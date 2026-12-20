import * as acorn from 'acorn'
import { type CoachFinding, type CoachMark, isProblem } from '../../shared/coach'
import type { LintIssue } from '../runtime'
import type { JsErrorInfo, JsFiles } from './quickjs'

/** Every rule here has a matching explanation in content/javascript/coach.<locale>.json. */
export const JS_LINT_RULES = [
  'js-var',
  'js-loose-eq',
  'js-undef',
  'js-unused-var',
  'js-nan-compare',
  'js-const-reassign'
] as const

export type JsLintRule = (typeof JS_LINT_RULES)[number]

const JS_GLOBALS = new Set([
  'Object',
  'Function',
  'Boolean',
  'Symbol',
  'Error',
  'AggregateError',
  'EvalError',
  'RangeError',
  'ReferenceError',
  'SyntaxError',
  'TypeError',
  'URIError',
  'Number',
  'BigInt',
  'Math',
  'Date',
  'String',
  'RegExp',
  'Array',
  'Int8Array',
  'Uint8Array',
  'Uint8ClampedArray',
  'Int16Array',
  'Uint16Array',
  'Int32Array',
  'Uint32Array',
  'Float32Array',
  'Float64Array',
  'BigInt64Array',
  'BigUint64Array',
  'Map',
  'Set',
  'WeakMap',
  'WeakSet',
  'ArrayBuffer',
  'SharedArrayBuffer',
  'DataView',
  'Atomics',
  'JSON',
  'Promise',
  'Reflect',
  'Proxy',
  'Intl',
  'WeakRef',
  'FinalizationRegistry',
  'Iterator',
  'Infinity',
  'NaN',
  'undefined',
  'globalThis',
  'isFinite',
  'isNaN',
  'parseFloat',
  'parseInt',
  'decodeURI',
  'decodeURIComponent',
  'encodeURI',
  'encodeURIComponent',
  'escape',
  'unescape',
  'eval',
  'console',
  'readline',
  'structuredClone'
])

/** module: the code may use import and export (main.js next to other files, and those files). */
export function parseJs(code: string, module = false): acorn.Program {
  return module
    ? acorn.parse(code, { ecmaVersion: 2025, sourceType: 'module', locations: true })
    : acorn.parse(code, { ecmaVersion: 2023, sourceType: 'script', locations: true })
}

const hasFiles = (files?: JsFiles): files is JsFiles => files !== undefined && Object.keys(files).length > 0

/** The .js files of the learner, main.js first. */
export function jsSources(code: string, files?: JsFiles): [name: string, code: string][] {
  return [['main.js', code], ...Object.entries(files ?? {}).filter(([name]) => name.endsWith('.js'))]
}

/**
 * QuickJS does not hand the import attributes to our loader, so check here that every JSON import is
 * written as in Node: import data from "./x.json" with { type: "json" }.
 */
export function checkJsonImports(code: string, files?: JsFiles): JsErrorInfo | undefined {
  if (!hasFiles(files)) return undefined
  for (const [file, source] of jsSources(code, files)) {
    let program: acorn.Program
    try {
      program = parseJs(source, true)
    } catch {
      continue // QuickJS reports the syntax error with its own wording
    }
    for (const node of program.body) {
      if (node.type !== 'ImportDeclaration' && !(node.type === 'ExportNamedDeclaration' && node.source) && node.type !== 'ExportAllDeclaration') continue
      const request = node.source?.value
      if (typeof request !== 'string' || !request.endsWith('.json')) continue
      const typed = (node.attributes ?? []).some(
        (attribute) =>
          (attribute.key.type === 'Identifier' ? attribute.key.name : attribute.key.value) === 'type' &&
          attribute.value.value === 'json'
      )
      if (!typed) {
        return {
          name: 'SyntaxError',
          message: `Importing ${request} needs: with { type: "json" }`,
          stack: '',
          line: node.loc?.start.line ?? 1,
          ...(file !== 'main.js' ? { file } : {})
        }
      }
    }
  }
  return undefined
}

type BindingKind = 'const' | 'let' | 'var' | 'param' | 'function' | 'catch' | 'class' | 'using' | 'await using'

interface Binding {
  name: string
  kind: BindingKind
  isTopLevel: boolean
  reads: number
  loc: acorn.SourceLocation
}

interface Scope {
  parent: Scope | null
  isVarScope: boolean
  isTopLevel: boolean
  isNonArrowFunction: boolean
  bindings: Map<string, Binding>
}

interface RawDiagnostic {
  rule: JsLintRule | 'syntax-error'
  severity: 'error' | 'warning'
  message: string
  detail?: string
  from: { row: number; column: number }
  to: { row: number; column: number }
}

function posFromLoc(pos: acorn.Position): { row: number; column: number } {
  return { row: pos.line, column: pos.column + 1 }
}

function spanOf(node: acorn.Node, fallbackWidth = 1): { from: { row: number; column: number }; to: { row: number; column: number } } {
  if (!node.loc) {
    return { from: { row: 1, column: 1 }, to: { row: 1, column: 1 + fallbackWidth } }
  }
  return {
    from: posFromLoc(node.loc.start),
    to: posFromLoc(node.loc.end)
  }
}

function collectPatternNames(pattern: acorn.Pattern | null | undefined, out: acorn.Identifier[]): void {
  if (!pattern) return
  switch (pattern.type) {
    case 'Identifier':
      out.push(pattern)
      break
    case 'ObjectPattern':
      for (const prop of pattern.properties) {
        if (prop.type === 'Property') collectPatternNames(prop.value, out)
        else collectPatternNames(prop.argument, out)
      }
      break
    case 'ArrayPattern':
      for (const elem of pattern.elements) {
        collectPatternNames(elem, out)
      }
      break
    case 'RestElement':
      collectPatternNames(pattern.argument, out)
      break
    case 'AssignmentPattern':
      collectPatternNames(pattern.left, out)
      break
  }
}

function addBinding(scope: Scope, id: acorn.Identifier, kind: BindingKind): void {
  if (scope.bindings.has(id.name)) return
  scope.bindings.set(id.name, {
    name: id.name,
    kind,
    isTopLevel: scope.isTopLevel,
    reads: 0,
    loc: id.loc ?? { start: { line: 1, column: 0 }, end: { line: 1, column: id.name.length } }
  })
}

function hoistVarsInStatements(stmts: readonly acorn.Statement[], varScope: Scope): void {
  const visitStmt = (stmt: acorn.Statement | null | undefined): void => {
    if (!stmt) return
    switch (stmt.type) {
      case 'VariableDeclaration':
        if (stmt.kind === 'var') {
          const ids: acorn.Identifier[] = []
          for (const decl of stmt.declarations) collectPatternNames(decl.id, ids)
          for (const id of ids) addBinding(varScope, id, 'var')
        }
        break
      case 'FunctionDeclaration':
        if (varScope.isTopLevel && stmt.id) addBinding(varScope, stmt.id, 'function')
        break
      case 'BlockStatement':
        for (const inner of stmt.body) visitStmt(inner)
        break
      case 'IfStatement':
        visitStmt(stmt.consequent)
        visitStmt(stmt.alternate)
        break
      case 'WhileStatement':
      case 'DoWhileStatement':
      case 'WithStatement':
      case 'LabeledStatement':
        visitStmt(stmt.body)
        break
      case 'ForStatement':
        if (stmt.init?.type === 'VariableDeclaration' && stmt.init.kind === 'var') {
          const ids: acorn.Identifier[] = []
          for (const decl of stmt.init.declarations) collectPatternNames(decl.id, ids)
          for (const id of ids) addBinding(varScope, id, 'var')
        }
        visitStmt(stmt.body)
        break
      case 'ForInStatement':
      case 'ForOfStatement':
        if (stmt.left.type === 'VariableDeclaration' && stmt.left.kind === 'var') {
          const ids: acorn.Identifier[] = []
          for (const decl of stmt.left.declarations) collectPatternNames(decl.id, ids)
          for (const id of ids) addBinding(varScope, id, 'var')
        }
        visitStmt(stmt.body)
        break
      case 'SwitchStatement':
        for (const sc of stmt.cases) {
          for (const inner of sc.consequent) visitStmt(inner)
        }
        break
      case 'TryStatement':
        visitStmt(stmt.block)
        if (stmt.handler) visitStmt(stmt.handler.body)
        visitStmt(stmt.finalizer)
        break
    }
  }
  for (const stmt of stmts) visitStmt(stmt)
}

function registerLexicalDecls(stmts: readonly acorn.Statement[], scope: Scope): void {
  for (const stmt of stmts) {
    if (stmt.type === 'FunctionDeclaration' && stmt.id) {
      addBinding(scope, stmt.id, 'function')
    } else if (stmt.type === 'ClassDeclaration' && stmt.id) {
      addBinding(scope, stmt.id, 'class')
    } else if (stmt.type === 'VariableDeclaration' && stmt.kind !== 'var') {
      const ids: acorn.Identifier[] = []
      for (const decl of stmt.declarations) collectPatternNames(decl.id, ids)
      for (const id of ids) addBinding(scope, id, stmt.kind)
    }
  }
}

function resolveBinding(scope: Scope, name: string): { binding?: Binding; isImplicitArguments?: boolean } {
  let cur: Scope | null = scope
  while (cur) {
    const found = cur.bindings.get(name)
    if (found) return { binding: found }
    if (name === 'arguments' && cur.isNonArrowFunction) return { isImplicitArguments: true }
    cur = cur.parent
  }
  return {}
}

function analyzeProgram(program: acorn.Program): RawDiagnostic[] {
  const diagnostics: RawDiagnostic[] = []
  const allScopes: Scope[] = []

  const newScope = (
    parent: Scope | null,
    options: { isVarScope?: boolean; isTopLevel?: boolean; isNonArrowFunction?: boolean } = {}
  ): Scope => {
    const scope: Scope = {
      parent,
      isVarScope: options.isVarScope ?? false,
      isTopLevel: options.isTopLevel ?? false,
      isNonArrowFunction: options.isNonArrowFunction ?? false,
      bindings: new Map()
    }
    allScopes.push(scope)
    return scope
  }

  const recordRef = (id: acorn.Identifier, scope: Scope, mode: 'read' | 'write' | 'readwrite'): void => {
    const resolved = resolveBinding(scope, id.name)
    if (resolved.isImplicitArguments) return
    if (!resolved.binding) {
      if (!JS_GLOBALS.has(id.name)) {
        const span = spanOf(id, id.name.length)
        diagnostics.push({
          rule: 'js-undef',
          severity: 'warning',
          message: `'${id.name}' is not defined.`,
          detail: `\`${id.name}\``,
          ...span
        })
      }
      return
    }
    if (mode !== 'write') {
      resolved.binding.reads += 1
    }
    if ((mode === 'write' || mode === 'readwrite') && resolved.binding.kind === 'const') {
      const span = spanOf(id, id.name.length)
      diagnostics.push({
        rule: 'js-const-reassign',
        severity: 'error',
        message: `Cannot reassign constant '${id.name}'.`,
        detail: `\`${id.name}\``,
        ...span
      })
    }
  }

  const visitPatternDefaultsAndKeys = (pattern: acorn.Pattern | null | undefined, scope: Scope): void => {
    if (!pattern) return
    switch (pattern.type) {
      case 'ObjectPattern':
        for (const prop of pattern.properties) {
          if (prop.type === 'Property') {
            if (prop.computed) visitExpr(prop.key as acorn.Expression, scope)
            visitPatternDefaultsAndKeys(prop.value, scope)
          } else {
            visitPatternDefaultsAndKeys(prop.argument, scope)
          }
        }
        break
      case 'ArrayPattern':
        for (const elem of pattern.elements) visitPatternDefaultsAndKeys(elem, scope)
        break
      case 'RestElement':
        visitPatternDefaultsAndKeys(pattern.argument, scope)
        break
      case 'AssignmentPattern':
        visitExpr(pattern.right, scope)
        visitPatternDefaultsAndKeys(pattern.left, scope)
        break
    }
  }

  const visitAssignTarget = (target: acorn.Pattern, scope: Scope, mode: 'write' | 'readwrite'): void => {
    switch (target.type) {
      case 'Identifier':
        recordRef(target, scope, mode)
        break
      case 'MemberExpression':
        visitExpr(target, scope)
        break
      case 'ObjectPattern':
        for (const prop of target.properties) {
          if (prop.type === 'Property') {
            if (prop.computed) visitExpr(prop.key as acorn.Expression, scope)
            visitAssignTarget(prop.value, scope, 'write')
          } else {
            visitAssignTarget(prop.argument, scope, 'write')
          }
        }
        break
      case 'ArrayPattern':
        for (const elem of target.elements) {
          if (elem) visitAssignTarget(elem, scope, 'write')
        }
        break
      case 'RestElement':
        visitAssignTarget(target.argument, scope, 'write')
        break
      case 'AssignmentPattern':
        visitExpr(target.right, scope)
        visitAssignTarget(target.left, scope, 'write')
        break
    }
  }

  const visitFunction = (
    fn: acorn.FunctionDeclaration | acorn.FunctionExpression | acorn.ArrowFunctionExpression,
    parentScope: Scope
  ): void => {
    const fnScope = newScope(parentScope, {
      isVarScope: true,
      isNonArrowFunction: fn.type !== 'ArrowFunctionExpression'
    })
    if (fn.type === 'FunctionExpression' && fn.id) {
      addBinding(fnScope, fn.id, 'function')
    }
    for (const param of fn.params) {
      const ids: acorn.Identifier[] = []
      collectPatternNames(param, ids)
      for (const id of ids) addBinding(fnScope, id, 'param')
      visitPatternDefaultsAndKeys(param, fnScope)
    }
    if (fn.body.type === 'BlockStatement') {
      hoistVarsInStatements(fn.body.body, fnScope)
      registerLexicalDecls(fn.body.body, fnScope)
      for (const stmt of fn.body.body) visitStmt(stmt, fnScope)
    } else {
      visitExpr(fn.body, fnScope)
    }
  }

  const visitClass = (cls: acorn.ClassDeclaration | acorn.ClassExpression, parentScope: Scope): void => {
    if (cls.superClass) visitExpr(cls.superClass, parentScope)
    const clsScope = newScope(parentScope)
    if (cls.type === 'ClassExpression' && cls.id) {
      addBinding(clsScope, cls.id, 'class')
    }
    for (const elem of cls.body.body) {
      if (elem.type === 'MethodDefinition') {
        if (elem.computed) visitExpr(elem.key as acorn.Expression, clsScope)
        visitFunction(elem.value, clsScope)
      } else if (elem.type === 'PropertyDefinition') {
        if (elem.computed) visitExpr(elem.key as acorn.Expression, clsScope)
        if (elem.value) visitExpr(elem.value, clsScope)
      } else if (elem.type === 'StaticBlock') {
        const blockScope = newScope(clsScope, { isVarScope: true })
        hoistVarsInStatements(elem.body, blockScope)
        registerLexicalDecls(elem.body, blockScope)
        for (const stmt of elem.body) visitStmt(stmt, blockScope)
      }
    }
  }

  const visitExpr = (node: acorn.Expression | acorn.Super | acorn.PrivateIdentifier | null | undefined, scope: Scope): void => {
    if (!node) return
    switch (node.type) {
      case 'Identifier':
        recordRef(node, scope, 'read')
        break
      case 'Literal':
      case 'ThisExpression':
      case 'Super':
      case 'PrivateIdentifier':
      case 'MetaProperty':
        break
      case 'ArrayExpression':
        for (const elem of node.elements) {
          if (!elem) continue
          if (elem.type === 'SpreadElement') visitExpr(elem.argument, scope)
          else visitExpr(elem, scope)
        }
        break
      case 'ObjectExpression':
        for (const prop of node.properties) {
          if (prop.type === 'SpreadElement') {
            visitExpr(prop.argument, scope)
          } else {
            if (prop.computed) visitExpr(prop.key as acorn.Expression, scope)
            visitExpr(prop.value as acorn.Expression, scope)
          }
        }
        break
      case 'FunctionExpression':
      case 'ArrowFunctionExpression':
        visitFunction(node, scope)
        break
      case 'ClassExpression':
        visitClass(node, scope)
        break
      case 'UnaryExpression':
      case 'AwaitExpression':
        visitExpr(node.argument, scope)
        break
      case 'UpdateExpression':
        if (node.argument.type === 'Identifier') {
          recordRef(node.argument, scope, 'readwrite')
        } else {
          visitExpr(node.argument, scope)
        }
        break
      case 'BinaryExpression': {
        const isEq = node.operator === '===' || node.operator === '!==' || node.operator === '==' || node.operator === '!='
        const comparesNaN =
          isEq &&
          ((node.left.type === 'Identifier' && node.left.name === 'NaN') ||
            (node.right.type === 'Identifier' && node.right.name === 'NaN'))
        if (comparesNaN) {
          diagnostics.push({
            rule: 'js-nan-compare',
            severity: 'warning',
            message: 'Comparing with NaN always evaluates to false for ===/== (use Number.isNaN).',
            detail: 'NaN',
            ...spanOf(node)
          })
        } else if (node.operator === '==' || node.operator === '!=') {
          const strict = node.operator === '==' ? '===' : '!=='
          diagnostics.push({
            rule: 'js-loose-eq',
            severity: 'warning',
            message: `Use strict '${strict}' instead of '${node.operator}'.`,
            detail: `\`${node.operator}\``,
            ...spanOf(node)
          })
        }
        if (node.left.type !== 'PrivateIdentifier') visitExpr(node.left, scope)
        visitExpr(node.right, scope)
        break
      }
      case 'LogicalExpression':
        visitExpr(node.left, scope)
        visitExpr(node.right, scope)
        break
      case 'AssignmentExpression':
        visitExpr(node.right, scope)
        visitAssignTarget(node.left, scope, node.operator === '=' ? 'write' : 'readwrite')
        break
      case 'ConditionalExpression':
        visitExpr(node.test, scope)
        visitExpr(node.consequent, scope)
        visitExpr(node.alternate, scope)
        break
      case 'CallExpression':
      case 'NewExpression':
        if (node.callee.type !== 'Super') visitExpr(node.callee, scope)
        for (const arg of node.arguments) {
          if (arg.type === 'SpreadElement') visitExpr(arg.argument, scope)
          else visitExpr(arg, scope)
        }
        break
      case 'MemberExpression':
        visitExpr(node.object, scope)
        if (node.computed && node.property.type !== 'PrivateIdentifier') {
          visitExpr(node.property, scope)
        }
        break
      case 'ChainExpression':
        visitExpr(node.expression, scope)
        break
      case 'SequenceExpression':
        for (const expr of node.expressions) visitExpr(expr, scope)
        break
      case 'TemplateLiteral':
        for (const expr of node.expressions) visitExpr(expr, scope)
        break
      case 'TaggedTemplateExpression':
        visitExpr(node.tag, scope)
        for (const expr of node.quasi.expressions) visitExpr(expr, scope)
        break
      case 'YieldExpression':
        if (node.argument) visitExpr(node.argument, scope)
        break
    }
  }

  const visitVarDecl = (decl: acorn.VariableDeclaration, scope: Scope, registerLexical: boolean): void => {
    if (decl.kind === 'var') {
      const loc = decl.loc?.start ?? { line: 1, column: 0 }
      diagnostics.push({
        rule: 'js-var',
        severity: 'warning',
        message: "Prefer 'let' or 'const' instead of 'var'.",
        detail: '`var`',
        from: posFromLoc(loc),
        to: { row: loc.line, column: loc.column + 4 }
      })
    }
    if (registerLexical && decl.kind !== 'var') {
      const ids: acorn.Identifier[] = []
      for (const d of decl.declarations) collectPatternNames(d.id, ids)
      for (const id of ids) addBinding(scope, id, decl.kind)
    }
    for (const d of decl.declarations) {
      visitPatternDefaultsAndKeys(d.id, scope)
      if (d.init) visitExpr(d.init, scope)
    }
  }

  const visitStmt = (stmt: acorn.Statement | null | undefined, scope: Scope): void => {
    if (!stmt) return
    switch (stmt.type) {
      case 'ExpressionStatement':
        visitExpr(stmt.expression, scope)
        break
      case 'BlockStatement': {
        const blockScope = newScope(scope)
        registerLexicalDecls(stmt.body, blockScope)
        for (const inner of stmt.body) visitStmt(inner, blockScope)
        break
      }
      case 'VariableDeclaration':
        visitVarDecl(stmt, scope, false)
        break
      case 'FunctionDeclaration':
        visitFunction(stmt, scope)
        break
      case 'ClassDeclaration':
        visitClass(stmt, scope)
        break
      case 'ReturnStatement':
      case 'ThrowStatement':
        if (stmt.argument) visitExpr(stmt.argument, scope)
        break
      case 'IfStatement':
        visitExpr(stmt.test, scope)
        visitStmt(stmt.consequent, scope)
        visitStmt(stmt.alternate, scope)
        break
      case 'WhileStatement':
        visitExpr(stmt.test, scope)
        visitStmt(stmt.body, scope)
        break
      case 'DoWhileStatement':
        visitStmt(stmt.body, scope)
        visitExpr(stmt.test, scope)
        break
      case 'ForStatement': {
        const loopScope = newScope(scope)
        if (stmt.init) {
          if (stmt.init.type === 'VariableDeclaration') visitVarDecl(stmt.init, loopScope, true)
          else visitExpr(stmt.init, loopScope)
        }
        if (stmt.test) visitExpr(stmt.test, loopScope)
        if (stmt.update) visitExpr(stmt.update, loopScope)
        visitStmt(stmt.body, loopScope)
        break
      }
      case 'ForInStatement':
      case 'ForOfStatement': {
        const loopScope = newScope(scope)
        if (stmt.left.type === 'VariableDeclaration') {
          visitVarDecl(stmt.left, loopScope, true)
        } else {
          visitAssignTarget(stmt.left, loopScope, 'write')
        }
        visitExpr(stmt.right, loopScope)
        visitStmt(stmt.body, loopScope)
        break
      }
      case 'SwitchStatement': {
        visitExpr(stmt.discriminant, scope)
        const switchScope = newScope(scope)
        for (const sc of stmt.cases) registerLexicalDecls(sc.consequent, switchScope)
        for (const sc of stmt.cases) {
          if (sc.test) visitExpr(sc.test, switchScope)
          for (const inner of sc.consequent) visitStmt(inner, switchScope)
        }
        break
      }
      case 'TryStatement':
        visitStmt(stmt.block, scope)
        if (stmt.handler) {
          const catchScope = newScope(scope)
          if (stmt.handler.param) {
            const ids: acorn.Identifier[] = []
            collectPatternNames(stmt.handler.param, ids)
            for (const id of ids) addBinding(catchScope, id, 'catch')
            visitPatternDefaultsAndKeys(stmt.handler.param, catchScope)
          }
          registerLexicalDecls(stmt.handler.body.body, catchScope)
          for (const inner of stmt.handler.body.body) visitStmt(inner, catchScope)
        }
        visitStmt(stmt.finalizer, scope)
        break
      case 'LabeledStatement':
      case 'WithStatement':
        if (stmt.type === 'WithStatement') visitExpr(stmt.object, scope)
        visitStmt(stmt.body, scope)
        break
    }
  }

  const topScope = newScope(null, { isVarScope: true, isTopLevel: true })
  const bodyStmts: acorn.Statement[] = []
  const exportedNames: acorn.Identifier[] = []
  const exportedExpressions: acorn.Expression[] = []
  for (const node of program.body) {
    if (node.type === 'ImportDeclaration') {
      // Imports are read-only bindings, like const.
      for (const specifier of node.specifiers) addBinding(topScope, specifier.local, 'const')
    } else if (node.type === 'ExportNamedDeclaration') {
      if (node.declaration) bodyStmts.push(node.declaration as acorn.Statement)
      else if (!node.source) {
        for (const specifier of node.specifiers) if (specifier.local.type === 'Identifier') exportedNames.push(specifier.local)
      }
    } else if (node.type === 'ExportDefaultDeclaration') {
      const { declaration } = node
      if ((declaration.type === 'FunctionDeclaration' || declaration.type === 'ClassDeclaration') && declaration.id) {
        bodyStmts.push(declaration)
      } else if (declaration.type !== 'FunctionDeclaration' && declaration.type !== 'ClassDeclaration') {
        exportedExpressions.push(declaration)
      }
    } else if (node.type !== 'ExportAllDeclaration') {
      bodyStmts.push(node)
    }
  }
  hoistVarsInStatements(bodyStmts, topScope)
  registerLexicalDecls(bodyStmts, topScope)
  for (const stmt of bodyStmts) visitStmt(stmt, topScope)
  for (const id of exportedNames) recordRef(id, topScope, 'read')
  for (const expression of exportedExpressions) visitExpr(expression, topScope)

  for (const scope of allScopes) {
    for (const binding of scope.bindings.values()) {
      if (binding.isTopLevel) continue
      if (binding.kind !== 'const' && binding.kind !== 'let' && binding.kind !== 'var') continue
      if (binding.name.startsWith('_')) continue
      if (binding.reads > 0) continue
      diagnostics.push({
        rule: 'js-unused-var',
        severity: 'warning',
        message: `'${binding.name}' is declared but its value is never read.`,
        detail: `\`${binding.name}\``,
        from: posFromLoc(binding.loc.start),
        to: posFromLoc(binding.loc.end)
      })
    }
  }

  return diagnostics.sort((a, b) => a.from.row - b.from.row || a.from.column - b.from.column)
}

function checkRaw(code: string, module = false): RawDiagnostic[] {
  let ast: acorn.Program
  try {
    ast = parseJs(code, module)
  } catch (error) {
    const err = error as SyntaxError & { loc?: { line: number; column: number } }
    const row = err.loc?.line ?? 1
    const col = (err.loc?.column ?? 0) + 1
    const message = err.message.replace(/\s*\(\d+:\d+\)\s*$/, '')
    return [
      {
        rule: 'syntax-error',
        severity: 'error',
        message,
        from: { row, column: col },
        to: { row, column: col + 1 }
      }
    ]
  }
  return analyzeProgram(ast)
}

/** name: which file the code is; files: the others. Only .js files are checked. */
export async function lintJavaScript(code: string, name = 'main.js', files?: JsFiles): Promise<LintIssue[]> {
  if (!name.endsWith('.js')) return []
  return checkRaw(code, name !== 'main.js' || hasFiles(files)).map(({ severity, message, from, to }) => ({ severity, message, from, to }))
}

const PROBLEM_RULES = new Set<string>(['js-undef', 'js-nan-compare', 'js-const-reassign'])

/** Adds static JavaScript lint remarks on lines where the coach does not already explain a problem. */
export async function addJsLintFindings(
  code: string,
  passed: boolean,
  findings: CoachFinding[],
  files?: JsFiles,
  /** Files the learner may edit. Missing: all of files. Read-only files are not the learner's code. */
  editable?: readonly string[]
): Promise<CoachFinding[]> {
  const lintOne = (source: string, file: string | undefined): CoachFinding[] => {
    const diagnostics = checkRaw(source, hasFiles(files))
    if (diagnostics.some((d) => d.rule === 'syntax-error')) return []
    const problemLines = new Set(findings.filter((f) => isProblem(f) && f.file === file).map((f) => f.line))
    return diagnostics.flatMap((d): CoachFinding[] => {
      if (d.rule === 'syntax-error' || problemLines.has(d.from.row)) return []
      const mark: CoachMark = PROBLEM_RULES.has(d.rule) && !passed ? '?' : '?!'
      return [{ rule: d.rule, mark, line: d.from.row, ...(file ? { file } : {}), ...(d.detail ? { detail: d.detail } : {}) }]
    })
  }
  const byLine = (a: CoachFinding, b: CoachFinding) => a.line - b.line
  const main = [...findings, ...lintOne(code, undefined)].filter((f) => !f.file).sort(byLine)
  const others = findings.filter((f) => f.file)
  for (const [name, source] of jsSources(code, files).slice(1)) {
    if (editable === undefined || editable.includes(name)) others.push(...lintOne(source, name))
  }
  // main.js keeps its place at the front: with one file this is the old result
  return [...main, ...others.sort(byLine)]
}

export function collectTopLevelNames(program: acorn.Program): string[] {
  const names = new Set<string>()
  const collectDecls = (stmt: acorn.Statement): void => {
    if (stmt.type === 'FunctionDeclaration' && stmt.id) {
      names.add(stmt.id.name)
    } else if (stmt.type === 'ClassDeclaration' && stmt.id) {
      names.add(stmt.id.name)
    } else if (stmt.type === 'VariableDeclaration') {
      const ids: acorn.Identifier[] = []
      for (const decl of stmt.declarations) collectPatternNames(decl.id, ids)
      for (const id of ids) names.add(id.name)
    } else if (stmt.type === 'BlockStatement') {
      for (const inner of stmt.body) {
        if (inner.type === 'VariableDeclaration' && inner.kind === 'var') collectDecls(inner)
      }
    }
  }
  for (const node of program.body) {
    if (node.type !== 'ImportDeclaration' && !node.type.startsWith('Export')) {
      collectDecls(node as acorn.Statement)
    }
  }
  return [...names]
}
