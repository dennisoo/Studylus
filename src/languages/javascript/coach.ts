import type * as acorn from 'acorn'
import { generate } from 'astring'
import type { QuickJSWASMModule } from 'quickjs-emscripten-core'
import type { CoachFinding } from '../../shared/coach'
import type { ExerciseConstraints, ExerciseMistake } from '../../shared/exercise'
import { collectTopLevelNames, jsSources, parseJs } from './lint'
import { type JsErrorInfo, type JsFiles, hasJsFiles, isStackOverflowError, readJsError, withQuickJSContext } from './quickjs'
import {
  findJsConstraintViolations,
  findNamedFunction,
  findPrimaryFunctionName,
  type RawJsTestEntry,
  runJsTestsInternal
} from './test_runner'

const MAX_VARIANTS = 40
const REPAIR_TIMEOUT_MS = 200
const MAX_LOOP_TICKS = 50_000

const LOOP_TYPES = new Set([
  'ForStatement',
  'ForOfStatement',
  'ForInStatement',
  'WhileStatement',
  'DoWhileStatement'
])

const SCOPE_TYPES = new Set([
  'FunctionDeclaration',
  'FunctionExpression',
  'ArrowFunctionExpression',
  'ClassDeclaration',
  'ClassExpression'
])

const JS_BUILTINS_FOR_SHAPE = new Set([
  'Array',
  'Boolean',
  'Date',
  'Error',
  'Infinity',
  'JSON',
  'Map',
  'Math',
  'NaN',
  'Number',
  'Object',
  'Promise',
  'RegExp',
  'Set',
  'String',
  'Symbol',
  'console',
  'isFinite',
  'isNaN',
  'parseFloat',
  'parseInt',
  'readline',
  'undefined'
])

function finding(
  rule: string,
  mark: CoachFinding['mark'],
  line: number,
  extra: Partial<Omit<CoachFinding, 'rule' | 'mark' | 'line'>> = {}
): CoachFinding {
  return { rule, mark, line, ...extra }
}

function walkShallow(node: unknown, out: acorn.Node[]): void {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const item of node) walkShallow(item, out)
    return
  }
  const obj = node as Record<string, unknown>
  if (typeof obj.type === 'string') {
    out.push(node as acorn.Node)
    if (SCOPE_TYPES.has(obj.type)) return
  }
  for (const key of Object.keys(obj)) {
    if (key === 'loc' || key === 'start' || key === 'end') continue
    walkShallow(obj[key], out)
  }
}

function walkAllPreorder(node: unknown, out: acorn.Node[]): void {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const item of node) walkAllPreorder(item, out)
    return
  }
  const obj = node as Record<string, unknown>
  if (typeof obj.type === 'string') {
    out.push(node as acorn.Node)
  }
  for (const key of Object.keys(obj)) {
    if (key === 'loc' || key === 'start' || key === 'end') continue
    walkAllPreorder(obj[key], out)
  }
}

function cloneAst<T>(node: T): T {
  return structuredClone(node)
}

function shapeOf(tree: acorn.Program): string {
  const copy = cloneAst(tree)
  const fixed = new Set<string>(JS_BUILTINS_FOR_SHAPE)
  for (const stmt of copy.body) {
    if (stmt.type === 'FunctionDeclaration' && stmt.id) fixed.add(stmt.id.name)
    if (stmt.type === 'VariableDeclaration') {
      for (const decl of stmt.declarations) {
        if (
          decl.id.type === 'Identifier' &&
          decl.init &&
          (decl.init.type === 'FunctionExpression' || decl.init.type === 'ArrowFunctionExpression')
        ) {
          fixed.add(decl.id.name)
        }
      }
    }
  }
  const names = new Map<string, string>()
  const normalize = (node: unknown, isPropKey: boolean): void => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (const item of node) normalize(item, false)
      return
    }
    const obj = node as Record<string, unknown>
    delete obj.start
    delete obj.end
    delete obj.loc
    delete obj.raw
    if (obj.type === 'Identifier' && !isPropKey && typeof obj.name === 'string') {
      if (!fixed.has(obj.name)) {
        let mapped = names.get(obj.name)
        if (!mapped) {
          mapped = `$${names.size}`
          names.set(obj.name, mapped)
        }
        obj.name = mapped
      }
      return
    }
    for (const key of Object.keys(obj)) {
      const val = obj[key]
      if (!val || typeof val !== 'object') continue
      if (
        obj.type === 'MemberExpression' &&
        key === 'property' &&
        obj.computed === false
      ) {
        normalize(val, true)
      } else if (
        obj.type === 'Property' &&
        key === 'key' &&
        obj.computed === false
      ) {
        normalize(val, true)
      } else {
        normalize(val, false)
      }
    }
  }
  normalize(copy, false)
  return JSON.stringify(copy)
}

function canonicalizeForMatch(tree: acorn.Program): acorn.Program {
  const copy = cloneAst(tree)
  const unwrapSingleBlock = (stmt: acorn.Statement): acorn.Statement => {
    if (stmt.type !== 'BlockStatement' || stmt.body.length !== 1) return stmt
    const inner = stmt.body[0]!
    if (
      inner.type === 'VariableDeclaration' ||
      inner.type === 'FunctionDeclaration' ||
      inner.type === 'ClassDeclaration'
    ) {
      return stmt
    }
    return inner
  }
  const visit = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (const item of node) visit(item)
      return
    }
    const obj = node as Record<string, unknown>
    if (obj.type === 'IfStatement') {
      const ifStmt = node as acorn.IfStatement
      ifStmt.consequent = unwrapSingleBlock(ifStmt.consequent)
      if (ifStmt.alternate) {
        ifStmt.alternate = unwrapSingleBlock(ifStmt.alternate)
      }
    } else if (typeof obj.type === 'string' && LOOP_TYPES.has(obj.type)) {
      const loopStmt = node as { body: acorn.Statement }
      loopStmt.body = unwrapSingleBlock(loopStmt.body)
    }
    for (const key of Object.keys(obj)) {
      if (key === 'loc' || key === 'start' || key === 'end') continue
      visit(obj[key])
    }
  }
  visit(copy)
  return copy
}

function matchKnownMistake(userAst: acorn.Program, mistakes: readonly ExerciseMistake[]): CoachFinding | null {
  const userCanon = canonicalizeForMatch(userAst)
  const userShape = shapeOf(userCanon)
  const userNodes: acorn.Node[] = []
  walkAllPreorder(userCanon, userNodes)

  for (let index = 0; index < mistakes.length; index++) {
    const mistake = mistakes[index]!
    if (!mistake.note) continue
    let knownAst: acorn.Program
    try {
      knownAst = canonicalizeForMatch(parseJs(mistake.code))
    } catch {
      continue
    }
    if (shapeOf(knownAst) !== userShape) continue
    const knownNodes: acorn.Node[] = []
    walkAllPreorder(knownAst, knownNodes)
    for (let i = 0; i < knownNodes.length && i < userNodes.length; i++) {
      if (knownNodes[i]!.loc?.start.line === mistake.note.line) {
        const line = userNodes[i]!.loc?.start.line ?? 1
        return finding('known-mistake', '?', line, { mistake: index })
      }
    }
    return finding('known-mistake', '?', 1, { mistake: index })
  }
  return null
}

function findConsoleLogCalls(nodes: readonly acorn.Node[]): acorn.CallExpression[] {
  return nodes.filter((n): n is acorn.CallExpression => {
    if (n.type !== 'CallExpression') return false
    const call = n as acorn.CallExpression
    const callee = call.callee
    return (
      callee.type === 'MemberExpression' &&
      !callee.computed &&
      callee.object.type === 'Identifier' &&
      callee.object.name === 'console' &&
      callee.property.type === 'Identifier' &&
      (callee.property.name === 'log' || callee.property.name === 'info') &&
      call.arguments.length > 0
    )
  })
}

function checkNeverReturns(
  fnNode: acorn.Function,
  fnLine: number,
  failed: readonly RawJsTestEntry[]
): CoachFinding | null {
  if (fnNode.body.type !== 'BlockStatement') return null
  if (!failed.some((entry) => !entry.error && entry.actualIsUndefined && entry.expectedText !== 'undefined')) {
    return null
  }
  const nodes: acorn.Node[] = []
  for (const stmt of fnNode.body.body) walkShallow(stmt, nodes)

  if (nodes.some((n) => n.type === 'YieldExpression')) return null
  if (nodes.some((n) => n.type === 'ReturnStatement' && (n as acorn.ReturnStatement).argument !== null)) {
    return null
  }
  const isEmpty = fnNode.body.body.every(
    (stmt) =>
      stmt.type === 'EmptyStatement' ||
      (stmt.type === 'ReturnStatement' && stmt.argument === null)
  )
  if (isEmpty) {
    return finding('empty-function', '?', fnLine)
  }
  const logs = findConsoleLogCalls(nodes)
  if (logs.length > 0) {
    return finding('log-instead-of-return', '?', logs[logs.length - 1]!.loc?.start.line ?? fnLine)
  }
  return finding('missing-return', '?', fnLine)
}

function checkNoOutput(tree: acorn.Program, failed: readonly RawJsTestEntry[]): CoachFinding | null {
  const allNodes: acorn.Node[] = []
  walkAllPreorder(tree, allNodes)
  const hasOutputCall = allNodes.some((n) => {
    if (n.type !== 'CallExpression') return false
    const callee = (n as acorn.CallExpression).callee
    return (
      callee.type === 'MemberExpression' &&
      !callee.computed &&
      callee.object.type === 'Identifier' &&
      callee.object.name === 'console' &&
      callee.property.type === 'Identifier' &&
      ['log', 'info', 'warn', 'error'].includes(callee.property.name)
    )
  })
  if (hasOutputCall) return null
  if (!failed.some((entry) => !entry.error && entry.actualIsEmptyOutput && entry.expectedText.trim().length > 0)) {
    return null
  }
  return finding('no-output', '?', 1)
}

function errorFinding(info: JsErrorInfo, caseName?: string): CoachFinding | null {
  if (isStackOverflowError(info)) {
    const counts = new Map<string, number>()
    const lastLines = new Map<string, { line: number; file?: string }>()
    for (const rawLine of info.stack.split(/\r?\n/)) {
      const m = /^\s*at\s+([^\s(]+)?\s*\(?(?!tests\.js)([A-Za-z][A-Za-z0-9_]*\.js):(\d+)(?::\d+)?\)?/.exec(rawLine)
      if (!m) continue
      const fnName = m[1] && m[1] !== '<eval>' ? m[1] : undefined
      const ln = Number(m[3])
      if (fnName) {
        counts.set(fnName, (counts.get(fnName) ?? 0) + 1)
        if (!lastLines.has(fnName)) lastLines.set(fnName, { line: ln, ...(m[2] !== 'main.js' ? { file: m[2] } : {}) })
      }
    }
    let topFn = 'recursion'
    let bestCount = -1
    for (const [name, count] of counts) {
      if (count > bestCount) {
        bestCount = count
        topFn = name
      }
    }
    const at = lastLines.get(topFn) ?? { line: info.line ?? 1, ...(info.file ? { file: info.file } : {}) }
    return finding('missing-base-case', '??', at.line, {
      ...(at.file ? { file: at.file } : {}),
      detail: topFn,
      ...(caseName !== undefined ? { case: caseName } : {})
    })
  }
  const line = info.line ?? 1
  const text = info.message ? `${info.name}: ${info.message}` : info.name
  return finding('runtime-error', '?', line, {
    ...(info.file ? { file: info.file } : {}),
    detail: text,
    ...(caseName !== undefined ? { case: caseName } : {})
  })
}

function isSimpleIndexLoop(loop: acorn.ForStatement): boolean {
  // Match `for (let/var i = 0; i < items.length; i++/+=1)`
  if (!loop.init || loop.init.type !== 'VariableDeclaration' || loop.init.declarations.length !== 1) {
    return false
  }
  const decl = loop.init.declarations[0]!
  if (decl.id.type !== 'Identifier' || !decl.init || decl.init.type !== 'Literal' || decl.init.value !== 0) {
    return false
  }
  const indexName = decl.id.name

  if (
    !loop.test ||
    loop.test.type !== 'BinaryExpression' ||
    loop.test.operator !== '<' ||
    loop.test.left.type !== 'Identifier' ||
    loop.test.left.name !== indexName ||
    loop.test.right.type !== 'MemberExpression' ||
    loop.test.right.computed ||
    loop.test.right.object.type !== 'Identifier' ||
    loop.test.right.property.type !== 'Identifier' ||
    loop.test.right.property.name !== 'length'
  ) {
    return false
  }
  const itemsName = loop.test.right.object.name

  if (!loop.update) return false
  const validUpdate =
    (loop.update.type === 'UpdateExpression' &&
      loop.update.operator === '++' &&
      loop.update.argument.type === 'Identifier' &&
      loop.update.argument.name === indexName) ||
    (loop.update.type === 'AssignmentExpression' &&
      loop.update.operator === '+=' &&
      loop.update.left.type === 'Identifier' &&
      loop.update.left.name === indexName &&
      loop.update.right.type === 'Literal' &&
      loop.update.right.value === 1)
  if (!validUpdate) return false

  const bodyNodes: acorn.Node[] = []
  walkAllPreorder(loop.body, bodyNodes)
  let reads = 0
  let mutatesIndexOrItems = false
  for (const node of bodyNodes) {
    if (node.type === 'MemberExpression') {
      const m = node as acorn.MemberExpression
      if (
        m.computed &&
        m.object.type === 'Identifier' &&
        m.object.name === itemsName &&
        m.property.type === 'Identifier' &&
        m.property.name === indexName
      ) {
        reads += 1
      }
    } else if (node.type === 'UpdateExpression') {
      const u = node as acorn.UpdateExpression
      if (u.argument.type === 'Identifier' && (u.argument.name === indexName || u.argument.name === itemsName)) {
        mutatesIndexOrItems = true
      }
    } else if (node.type === 'AssignmentExpression') {
      const a = node as acorn.AssignmentExpression
      if (
        a.left.type === 'MemberExpression' &&
        a.left.object.type === 'Identifier' &&
        a.left.object.name === itemsName
      ) {
        mutatesIndexOrItems = true
      } else if (a.left.type === 'Identifier' && a.left.name === indexName) {
        mutatesIndexOrItems = true
      }
    }
  }
  if (mutatesIndexOrItems || reads === 0) return false
  let indexOrItemsUses = 0
  for (const node of bodyNodes) {
    if (node.type === 'Identifier') {
      const id = node as acorn.Identifier
      if (id.name === indexName || id.name === itemsName) indexOrItemsUses += 1
    }
  }
  return indexOrItemsUses === 2 * reads
}

function instrumentForStepCount(code: string): string {
  const tree = parseJs(code)
  const copy = cloneAst(tree)
  const tickStmt = (): acorn.Statement => parseJs('__steps++;').body[0] as acorn.Statement

  const instrumentNode = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (const item of node) instrumentNode(item)
      return
    }
    const obj = node as Record<string, unknown>
    for (const key of Object.keys(obj)) {
      if (key === 'loc' || key === 'start' || key === 'end') continue
      instrumentNode(obj[key])
    }
    if (obj.type === 'BlockStatement') {
      const block = node as acorn.BlockStatement
      const nextBody: acorn.Statement[] = []
      for (const stmt of block.body) {
        nextBody.push(tickStmt(), stmt)
      }
      block.body = nextBody
    } else if (obj.type === 'ArrowFunctionExpression') {
      const arrow = node as acorn.ArrowFunctionExpression
      if (arrow.body.type !== 'BlockStatement') {
        arrow.body = {
          type: 'BlockStatement',
          body: [tickStmt(), { type: 'ReturnStatement', argument: arrow.body } as acorn.ReturnStatement]
        } as acorn.BlockStatement
        arrow.expression = false
      }
    } else if (
      (obj.type === 'ForStatement' ||
        obj.type === 'ForOfStatement' ||
        obj.type === 'ForInStatement' ||
        obj.type === 'WhileStatement' ||
        obj.type === 'DoWhileStatement') &&
      (obj.body as acorn.Statement).type !== 'BlockStatement'
    ) {
      const loop = node as { body: acorn.Statement }
      loop.body = {
        type: 'BlockStatement',
        body: [tickStmt(), loop.body]
      } as acorn.BlockStatement
    }
  }
  instrumentNode(copy)
  return generate(copy)
}

function countStepsForSize(qjs: QuickJSWASMModule, instrumentedCode: string, testsCode: string, size: number): number {
  const ast = parseJs(instrumentedCode)
  const names = collectTopLevelNames(ast)
  const modExpr = `({${names.map((n) => `get ${n}(){ return ${n}; }`).join(', ')}})`
  return withQuickJSContext(qjs, { timeoutMs: 400 }, (ctx) => {
    const res = ctx.evalCode(
      `(() => {
        let __steps = 0;
        ${instrumentedCode}
        const __mod = ${modExpr};
        ${testsCode}
        grow(__mod, ${size});
        return __steps;
      })()`,
      'grow_check.js',
      { type: 'global' }
    )
    if (res.error) {
      res.error.dispose()
      return Number.POSITIVE_INFINITY
    }
    const count = ctx.getNumber(res.value)
    res.value.dispose()
    return count
  })
}

function growsFaster(qjs: QuickJSWASMModule, userCode: string, solutionCode: string, testsCode: string): boolean {
  let userInst: string
  let solInst: string
  try {
    userInst = instrumentForStepCount(userCode)
    solInst = instrumentForStepCount(solutionCode)
  } catch {
    return false
  }
  const growth = (inst: string) => {
    const small = countStepsForSize(qjs, inst, testsCode, 16)
    const large = countStepsForSize(qjs, inst, testsCode, 64)
    return large / Math.max(small, 1)
  }
  return growth(userInst) > 2 * growth(solInst)
}

function matchesIdiom(call: acorn.CallExpression | acorn.NewExpression, idioms: readonly string[]): string | undefined {
  if (idioms.length === 0) return undefined
  if (call.type === 'NewExpression') {
    if (call.callee.type === 'Identifier' && idioms.includes(call.callee.name)) {
      return call.callee.name
    }
    return undefined
  }
  const calleeText = generate(call.callee)
  if (idioms.includes(calleeText)) return calleeText
  if (call.callee.type === 'MemberExpression' && !call.callee.computed && call.callee.property.type === 'Identifier') {
    const methodToken = `.${call.callee.property.name}`
    if (idioms.includes(methodToken)) return methodToken
  }
  return undefined
}

function getParamNames(fn: acorn.Function): Set<string> {
  const names = new Set<string>()
  const collect = (pat: acorn.Pattern | null | undefined): void => {
    if (!pat) return
    if (pat.type === 'Identifier') names.add(pat.name)
    else if (pat.type === 'ArrayPattern') pat.elements.forEach((e) => collect(e))
    else if (pat.type === 'ObjectPattern') {
      for (const prop of pat.properties) {
        collect(prop.type === 'Property' ? prop.value : prop.argument)
      }
    } else if (pat.type === 'RestElement') collect(pat.argument)
    else if (pat.type === 'AssignmentPattern') collect(pat.left)
  }
  for (const param of fn.params) collect(param)
  return names
}

function reviewPassed(
  qjs: QuickJSWASMModule,
  userTree: acorn.Program,
  userCode: string,
  solutionCode: string,
  testsCode: string,
  fnInfo: { node: acorn.Function; name: string; line: number } | undefined,
  idioms: readonly string[],
  isProgram: boolean,
  hasGrow: boolean
): CoachFinding[] {
  const scopeNode = isProgram ? userTree : fnInfo?.node
  if (!scopeNode) return []
  const nodes: acorn.Node[] = []
  if (scopeNode === userTree) {
    for (const stmt of userTree.body) walkShallow(stmt, nodes)
  } else {
    walkShallow((scopeNode as acorn.Function).body, nodes)
  }

  const loops = nodes.filter((n) => LOOP_TYPES.has(n.type))
  const remarks: CoachFinding[] = []
  for (const loop of loops) {
    if (loop.type === 'ForStatement' && isSimpleIndexLoop(loop as acorn.ForStatement)) {
      remarks.push(finding('index-loop', '?!', loop.loc?.start.line ?? 1))
    }
  }

  if (!isProgram && hasGrow && growsFaster(qjs, userCode, solutionCode, testsCode)) {
    const nestedLoops: acorn.Node[] = []
    for (const loop of loops) {
      const innerNodes: acorn.Node[] = []
      walkShallow((loop as { body?: acorn.Node }).body, innerNodes)
      for (const inner of innerNodes) {
        if (LOOP_TYPES.has(inner.type)) nestedLoops.push(inner)
      }
    }
    const line = nestedLoops[0]?.loc?.start.line ?? fnInfo?.line ?? 1
    remarks.push(finding('too-many-steps', '?!', line))
  }
  if (remarks.length > 0) return remarks

  if (loops.length === 0) {
    for (const node of nodes) {
      if (node.type === 'CallExpression' || node.type === 'NewExpression') {
        const matched = matchesIdiom(node as acorn.CallExpression | acorn.NewExpression, idioms)
        if (matched) {
          return [finding('uses-library', '!!', node.loc?.start.line ?? 1, { detail: matched })]
        }
      }
    }
  }

  if (fnInfo) {
    const params = getParamNames(fnInfo.node)
    for (const loop of loops) {
      if (loop.type === 'ForOfStatement') {
        const forOf = loop as acorn.ForOfStatement
        if (forOf.right.type === 'Identifier' && params.has(forOf.right.name)) {
          return [finding('direct-loop', '!', forOf.loc?.start.line ?? 1)]
        }
      }
    }
  }
  return []
}

function isLengthExpr(node: acorn.Expression): boolean {
  return (
    node.type === 'MemberExpression' &&
    !node.computed &&
    node.property.type === 'Identifier' &&
    (node.property.name === 'length' || node.property.name === 'size')
  )
}

function isSubOneLength(node: acorn.Expression): acorn.Expression | null {
  if (
    node.type === 'BinaryExpression' &&
    node.operator === '-' &&
    node.right.type === 'Literal' &&
    node.right.value === 1 &&
    isLengthExpr(node.left as acorn.Expression)
  ) {
    return node.left as acorn.Expression
  }
  return null
}

function tryRepairs(
  qjs: QuickJSWASMModule,
  userAst: acorn.Program,
  testsCode: string,
  constraints?: ExerciseConstraints,
  files?: JsFiles,
  editable?: readonly string[]
): CoachFinding | null {
  const tree = cloneAst(userAst)
  let attempts = 0

  const testPatched = (): boolean => {
    if (attempts >= MAX_VARIANTS) return false
    attempts += 1
    const patchedCode = generate(tree)
    const res = runJsTestsInternal(qjs, patchedCode, testsCode, constraints, REPAIR_TIMEOUT_MS, files, editable)
    return res.result.passed
  }

  const allNodes: acorn.Node[] = []
  walkAllPreorder(tree, allNodes)

  for (const node of allNodes) {
    if (attempts >= MAX_VARIANTS) break

    // 1. wrong-start: flip 0 <-> 1 in let/var accumulator init
    if (node.type === 'VariableDeclaration' && (node as acorn.VariableDeclaration).kind !== 'const') {
      const vd = node as acorn.VariableDeclaration
      for (const decl of vd.declarations) {
        if (
          decl.init &&
          decl.init.type === 'Literal' &&
          (decl.init.value === 0 || decl.init.value === 1)
        ) {
          const orig = decl.init.value
          decl.init.value = 1 - orig
          decl.init.raw = String(decl.init.value)
          if (testPatched()) return finding('wrong-start', '?', decl.loc?.start.line ?? vd.loc?.start.line ?? 1)
          decl.init.value = orig
          decl.init.raw = String(orig)
        }
      }
    }

    // 2. wrong-boundary and 3. strict-equality
    if (node.type === 'BinaryExpression') {
      const bin = node as acorn.BinaryExpression
      const line = bin.loc?.start.line ?? 1
      const boundaryFlip: Partial<Record<acorn.BinaryOperator, acorn.BinaryOperator>> = {
        '<': '<=',
        '<=': '<',
        '>': '>=',
        '>=': '>'
      }
      const nextBoundary = boundaryFlip[bin.operator]
      if (nextBoundary) {
        const origOp = bin.operator
        bin.operator = nextBoundary
        if (testPatched()) return finding('wrong-boundary', '?', line)
        bin.operator = origOp
      }
      if (bin.operator === '==' || bin.operator === '!=') {
        const origOp = bin.operator
        bin.operator = origOp === '==' ? '===' : '!=='
        if (testPatched()) return finding('strict-equality', '?', line)
        bin.operator = origOp
      }
    }

    // 4. sort-lexicographic: .sort() -> .sort((a, b) => a - b)
    if (node.type === 'CallExpression') {
      const call = node as acorn.CallExpression
      if (
        call.arguments.length === 0 &&
        call.callee.type === 'MemberExpression' &&
        !call.callee.computed &&
        call.callee.property.type === 'Identifier' &&
        call.callee.property.name === 'sort'
      ) {
        const cmpExpr = (parseJs('(a, b) => a - b').body[0] as acorn.ExpressionStatement).expression
        call.arguments = [cmpExpr]
        const passed = testPatched()
        call.arguments = []
        if (passed) return finding('sort-lexicographic', '?', call.loc?.start.line ?? 1)
      }
    }

    // 5. off-by-one-loop in for (...)
    if (node.type === 'ForStatement') {
      const forStmt = node as acorn.ForStatement
      if (forStmt.test?.type === 'BinaryExpression') {
        const testExpr = forStmt.test
        const line = testExpr.loc?.start.line ?? forStmt.loc?.start.line ?? 1
        const origOp = testExpr.operator
        const origRight = testExpr.right
        if (origOp === '<=' && isLengthExpr(origRight as acorn.Expression)) {
          testExpr.operator = '<'
          if (testPatched()) return finding('off-by-one-loop', '?', line)
          testExpr.operator = origOp
        } else if (origOp === '<') {
          const baseLen = isSubOneLength(origRight as acorn.Expression)
          if (baseLen) {
            testExpr.right = baseLen
            if (testPatched()) return finding('off-by-one-loop', '?', line)
            testExpr.right = origRight
          } else if (!isLengthExpr(origRight as acorn.Expression)) {
            testExpr.operator = '<='
            if (testPatched()) return finding('off-by-one-loop', '?', line)
            testExpr.operator = origOp
          }
        } else if (origOp === '<=' && !isLengthExpr(origRight as acorn.Expression)) {
          testExpr.operator = '<'
          if (testPatched()) return finding('off-by-one-loop', '?', line)
          testExpr.operator = origOp
        }
      }
    }
  }

  // 6. early-return & 7. reset-in-loop (block-level mutations)
  const blockNodes: { body: acorn.Statement[] }[] = []
  walkAllPreorder(tree, allNodes.splice(0))
  const collectBlocks = (n: unknown): void => {
    if (!n || typeof n !== 'object') return
    if (Array.isArray(n)) {
      for (const item of n) collectBlocks(item)
      return
    }
    const obj = n as Record<string, unknown>
    if ((obj.type === 'Program' || obj.type === 'BlockStatement') && Array.isArray(obj.body)) {
      blockNodes.push(n as { body: acorn.Statement[] })
    }
    for (const key of Object.keys(obj)) {
      if (key === 'loc' || key === 'start' || key === 'end') continue
      collectBlocks(obj[key])
    }
  }
  collectBlocks(tree)

  for (const outerBlock of blockNodes) {
    if (attempts >= MAX_VARIANTS) break
    for (let idx = 0; idx < outerBlock.body.length; idx++) {
      const stmt = outerBlock.body[idx]!
      if (!LOOP_TYPES.has(stmt.type)) continue
      const loopBody = (stmt as { body: acorn.Statement }).body
      if (loopBody.type !== 'BlockStatement') continue

      // Check early-return: any ReturnStatement in loopBody's nested blocks
      const innerBlocks: acorn.BlockStatement[] = []
      const gatherLoopBlocks = (n: unknown): void => {
        if (!n || typeof n !== 'object') return
        if (Array.isArray(n)) {
          for (const item of n) gatherLoopBlocks(item)
          return
        }
        const o = n as Record<string, unknown>
        if (typeof o.type === 'string' && SCOPE_TYPES.has(o.type)) return
        if (o.type === 'BlockStatement') innerBlocks.push(n as acorn.BlockStatement)
        for (const k of Object.keys(o)) {
          if (k !== 'loc' && k !== 'start' && k !== 'end') gatherLoopBlocks(o[k])
        }
      }
      gatherLoopBlocks(loopBody)

      for (const inner of innerBlocks) {
        for (let i = 0; i < inner.body.length; i++) {
          if (attempts >= MAX_VARIANTS) break
          const s = inner.body[i]!
          if (s.type === 'ReturnStatement') {
            const line = s.loc?.start.line ?? 1
            const emptyStmt: acorn.EmptyStatement = { type: 'EmptyStatement', start: 0, end: 0 }
            inner.body[i] = emptyStmt
            const afterIdx = outerBlock.body.indexOf(stmt) + 1
            outerBlock.body.splice(afterIdx, 0, s)
            const passed = testPatched()
            outerBlock.body.splice(afterIdx, 1)
            inner.body[i] = s
            if (passed) return finding('early-return', '?', line)
          } else if (s.type === 'IfStatement') {
            for (const branch of ['consequent', 'alternate'] as const) {
              const target = s[branch]
              if (target && target.type === 'ReturnStatement') {
                const line = target.loc?.start.line ?? 1
                s[branch] = { type: 'EmptyStatement', start: 0, end: 0 } as acorn.EmptyStatement
                const afterIdx = outerBlock.body.indexOf(stmt) + 1
                outerBlock.body.splice(afterIdx, 0, target)
                const passed = testPatched()
                outerBlock.body.splice(afterIdx, 1)
                s[branch] = target
                if (passed) return finding('early-return', '?', line)
              }
            }
          }
        }
      }

      // Check reset-in-loop: assignment `x = literal` inside loop body moved before the loop
      if (loopBody.body.length > 1) {
        for (let i = 0; i < loopBody.body.length; i++) {
          if (attempts >= MAX_VARIANTS) break
          const s = loopBody.body[i]!
          const isResetAssign =
            s.type === 'ExpressionStatement' &&
            s.expression.type === 'AssignmentExpression' &&
            s.expression.operator === '=' &&
            s.expression.left.type === 'Identifier' &&
            s.expression.right.type === 'Literal'
          if (isResetAssign) {
            const line = s.loc?.start.line ?? 1
            loopBody.body.splice(i, 1)
            const beforeIdx = outerBlock.body.indexOf(stmt)
            outerBlock.body.splice(beforeIdx, 0, s)
            const passed = testPatched()
            outerBlock.body.splice(beforeIdx, 1)
            loopBody.body.splice(i, 0, s)
            if (passed) return finding('reset-in-loop', '?', line)
          }
        }
      }
    }
  }

  return null
}

export function analyzeJsCode(
  qjs: QuickJSWASMModule,
  code: string,
  exercise: {
    testsCode: string
    solutionCode: string
    commonMistakes: readonly ExerciseMistake[]
    idioms: readonly string[]
    constraints?: ExerciseConstraints
  },
  files?: JsFiles,
  /** Files the learner may edit. Missing: all of files. Read-only files are not the learner's code. */
  editable?: readonly string[]
): CoachFinding[] {
  const modules = hasJsFiles(files)
  let userAst: acorn.Program | undefined
  const extraAsts: [file: string, ast: acorn.Program][] = []
  for (const [file, source] of jsSources(code, files)) {
    if (file !== 'main.js' && editable !== undefined && !editable.includes(file)) continue
    try {
      const ast = parseJs(source, modules)
      if (file === 'main.js') userAst = ast
      else extraAsts.push([file, ast])
    } catch (error) {
      const err = error as SyntaxError & { loc?: { line: number } }
      const msg = err.message.replace(/\s*\(\d+:\d+\)\s*$/, '')
      return [finding('syntax-error', '?', err.loc?.line ?? 1, { detail: msg, ...(file !== 'main.js' ? { file } : {}) })]
    }
  }
  if (!userAst) return []

  const testsAst = parseJs(exercise.testsCode)
  const isProgram = collectTopLevelNames(testsAst).includes('runProgram')
  const hasGrow = collectTopLevelNames(testsAst).includes('grow')

  let fnInfo: { node: acorn.Function; name: string; line: number } | undefined
  if (!isProgram) {
    const solAst = parseJs(exercise.solutionCode, modules)
    const expectedName = findPrimaryFunctionName(solAst)
    if (expectedName) {
      const topNames = collectTopLevelNames(userAst)
      // With files the function may live in another file; the tests then report a missing export.
      if (!modules && !topNames.includes(expectedName)) {
        return [finding('function-missing', '?', 1, { detail: expectedName })]
      }
      fnInfo = findNamedFunction(userAst, expectedName)
    }
  }

  // The other files count too: a forbidden call does not become fine by moving it into a module.
  const violations = [
    ...findJsConstraintViolations(userAst, exercise.constraints, true),
    ...extraAsts.flatMap(([file, ast]) =>
      findJsConstraintViolations(ast, exercise.constraints, true).map((v) => ({ ...v, file }))
    )
  ]
  if (violations.length > 0) {
    return violations.map((v) => finding(v.rule, '?', v.line, { detail: v.detail, ...(v.file ? { file: v.file } : {}) }))
  }

  const run = runJsTestsInternal(qjs, code, exercise.testsCode, exercise.constraints, undefined, files, editable)
  if (run.topLevelError && run.rawEntries.length === 0) {
    const err = errorFinding(run.topLevelError)
    return err ? [err] : []
  }

  const failed = run.rawEntries.filter((entry) => !entry.passed)
  if (failed.length === 0 && !run.topLevelError && run.result.passed) {
    return reviewPassed(
      qjs,
      userAst,
      code,
      exercise.solutionCode,
      exercise.testsCode,
      fnInfo,
      exercise.idioms,
      isProgram,
      hasGrow && !modules // shortcut: the step count compares plain scripts only
    )
  }

  const known = matchKnownMistake(userAst, exercise.commonMistakes)
  if (known) return [known]

  if (fnInfo) {
    const retFinding = checkNeverReturns(fnInfo.node, fnInfo.line, failed)
    if (retFinding) return [retFinding]
  }

  if (isProgram) {
    const outputFinding = checkNoOutput(userAst, failed)
    if (outputFinding) return [outputFinding]
  }

  const errors = new Map<string, CoachFinding>()
  for (const entry of failed) {
    if (entry.error) {
      const f = errorFinding(entry.error, entry.name)
      const key = `${f?.file ?? ''}:${f?.line}`
      if (f && !errors.has(key)) errors.set(key, f)
    }
  }
  const errorList = [...errors.values()]
  if (errorList.some((f) => f.rule !== 'runtime-error')) {
    return errorList
  }

  const repaired = tryRepairs(qjs, userAst, exercise.testsCode, exercise.constraints, files, editable)
  if (repaired) return [repaired]

  return errorList
}

export function findJsEndlessLoop(
  qjs: QuickJSWASMModule,
  code: string,
  testsCode: string,
  timeoutMs = 4_000,
  files?: JsFiles
): CoachFinding[] {
  // shortcut: the loop probe wraps main.js in a function, which imports do not allow; a program with files
  // that never ends only gets the time limit message.
  if (hasJsFiles(files)) return []
  let ast: acorn.Program
  try {
    ast = parseJs(code)
  } catch {
    return []
  }

  const copy = cloneAst(ast)
  let loopCount = 0
  const hitCall = (line: number): acorn.Statement =>
    parseJs(`__studylusLoopHit(${line});`).body[0] as acorn.Statement

  const instrumentLoops = (node: unknown): void => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (const item of node) instrumentLoops(item)
      return
    }
    const obj = node as Record<string, unknown>
    for (const key of Object.keys(obj)) {
      if (key === 'loc' || key === 'start' || key === 'end') continue
      instrumentLoops(obj[key])
    }
    if (typeof obj.type === 'string' && LOOP_TYPES.has(obj.type)) {
      loopCount += 1
      const loop = node as { loc?: acorn.SourceLocation | null; body: acorn.Statement }
      const line = loop.loc?.start.line ?? 1
      if (loop.body.type === 'BlockStatement') {
        loop.body.body.unshift(hitCall(line))
      } else {
        loop.body = {
          type: 'BlockStatement',
          body: [hitCall(line), loop.body]
        } as acorn.BlockStatement
      }
    }
  }
  instrumentLoops(copy)
  if (loopCount === 0) return []

  const instrumentedCode = generate(copy)
  let hitLine: number | undefined

  const testsAst = parseJs(testsCode)
  const isProgram = collectTopLevelNames(testsAst).includes('runProgram')

  withQuickJSContext(qjs, { timeoutMs }, (ctx) => {
    let ticks = 0
    const recentHits = new Map<number, number>()
    const hitFn = ctx.newFunction('__studylusLoopHit', (lineHandle) => {
      const ln = ctx.getNumber(lineHandle)
      ticks += 1
      if (ticks > MAX_LOOP_TICKS / 2) {
        recentHits.set(ln, (recentHits.get(ln) ?? 0) + 1)
      }
      if (ticks >= MAX_LOOP_TICKS) {
        let bestLine = ln
        let maxLine = -1
        for (const candidate of recentHits.keys()) {
          if (candidate > maxLine) {
            maxLine = candidate
            bestLine = candidate
          }
        }
        hitLine = bestLine
        throw new Error(`__ENDLESS_LOOP__:${bestLine}`)
      }
    })
    ctx.setProp(ctx.global, '__studylusLoopHit', hitFn)
    hitFn.dispose()

    const names = collectTopLevelNames(ast)
    const modWrapper = `new Proxy({${names.map((n) => `get ${n}(){ return ${n}; }`).join(', ')}}, {})`
    const script = isProgram
      ? `(() => {
          function __prog(...inputs) {
            const __pending = inputs.map(String);
            const readline = () => (__pending.length > 0 ? __pending.shift() : "");
            ${instrumentedCode}
          }
          ${testsCode}
          runProgram(__prog, (_n, fn) => fn());
        })()`
      : `(() => {
          ${instrumentedCode}
          const __mod = ${modWrapper};
          ${testsCode}
          run(__mod, (_n, fn) => fn());
        })()`

    const res = ctx.evalCode(script, 'main.js', { type: 'global' })
    if (res.error) {
      const info = readJsError(ctx, res.error)
      res.error.dispose()
      const m = /__ENDLESS_LOOP__:(\d+)/.exec(info.message)
      if (m) hitLine = Number(m[1])
    } else {
      res.value.dispose()
    }
  })

  return hitLine !== undefined ? [finding('endless-loop', '??', hitLine)] : []
}
