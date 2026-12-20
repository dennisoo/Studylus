import type * as acorn from 'acorn'
import { generate } from 'astring'
import type { QuickJSHandle, QuickJSWASMModule } from 'quickjs-emscripten-core'
import type { Trace } from '../../shared/trace'
import { checkJsonImports, collectTopLevelNames, parseJs } from './lint'
import {
  formatJsErrorMessage,
  hasJsFiles,
  installJsModules,
  type JsFiles,
  readJsError,
  withQuickJSContext
} from './quickjs'
import { MISSING_FUNCTION_HANDLER } from './test_runner'

const TRACE_RUNTIME_SCRIPT = `(function (maxSteps, maxValues, maxItems, maxObjects, maxText, maxOutput) {
  let outputText = "";
  let stepCount = 0;
  let valueCount = 0;
  let active = false;
  let truncated = false;
  const steps = [];
  const stack = [];
  const known = new Map();

  function fmtNested(val, seen) {
    if (val === null) return "null";
    if (val === undefined) return "undefined";
    const t = typeof val;
    if (t === "string") return JSON.stringify(val);
    if (t === "number") return Object.is(val, -0) ? "-0" : String(val);
    if (t === "bigint") return val.toString() + "n";
    if (t === "boolean" || t === "symbol") return String(val);
    if (t === "function") return "[Function" + (val.name ? ": " + val.name : "") + "]";
    if (seen.has(val)) return "[Circular]";
    seen.add(val);
    try {
      if (val instanceof Error) return val.name + (val.message ? ": " + val.message : "");
      if (val instanceof Date) return Number.isNaN(val.getTime()) ? "Invalid Date" : val.toISOString();
      if (val instanceof RegExp) return val.toString();
      if (Array.isArray(val)) {
        const parts = [];
        for (let i = 0; i < val.length; i++) {
          parts.push(i in val ? fmtNested(val[i], seen) : "<empty>");
        }
        return "[" + parts.join(", ") + "]";
      }
      if (val instanceof Set) {
        const parts = [];
        for (const item of val) parts.push(fmtNested(item, seen));
        return "Set(" + val.size + ") {" + (parts.length ? " " + parts.join(", ") + " " : "") + "}";
      }
      if (val instanceof Map) {
        const parts = [];
        for (const [k, v] of val) parts.push(fmtNested(k, seen) + " => " + fmtNested(v, seen));
        return "Map(" + val.size + ") {" + (parts.length ? " " + parts.join(", ") + " " : "") + "}";
      }
      const keys = Object.keys(val);
      if (keys.length === 0) return "{}";
      const parts = keys.map((k) => k + ": " + fmtNested(val[k], seen));
      return "{ " + parts.join(", ") + " }";
    } finally {
      seen.delete(val);
    }
  }

  function addOutput(chunk) {
    if (!active || outputText.length >= maxOutput) return;
    outputText = (outputText + chunk).slice(0, maxOutput);
  }

  function logArgs(...args) {
    addOutput(args.map((a) => (typeof a === "string" ? a : fmtNested(a, new Set()))).join(" ") + "\\n");
  }

  function shortText(text) {
    return text.length <= maxText ? text : text.slice(0, maxText) + " …";
  }

  function encodeValue(val, queue) {
    valueCount += 1;
    if (val === null) return { text: "null" };
    if (val === undefined) return { text: "undefined" };
    const t = typeof val;
    if (t === "boolean" || t === "symbol") return { text: String(val) };
    if (t === "bigint") return { text: val.toString() + "n" };
    if (t === "number") return { text: Object.is(val, -0) ? "-0" : String(val) };
    if (t === "string") {
      const sliced = val.length <= maxText ? val : val.slice(0, maxText);
      const quoted = JSON.stringify(sliced);
      return { text: val.length <= maxText ? quoted : quoted + " …" };
    }
    if (t === "function") {
      return { text: "function " + (val.name || "anonymous") };
    }
    if (val instanceof Date) {
      return { text: Number.isNaN(val.getTime()) ? "Invalid Date" : val.toISOString() };
    }
    if (val instanceof RegExp) {
      return { text: shortText(val.toString()) };
    }
    if (val instanceof Error) {
      return { text: shortText(val.name + (val.message ? ": " + val.message : "")) };
    }
    let id = known.get(val);
    if (id === undefined) {
      id = known.size + 1;
      known.set(val, id);
    }
    queue.push([id, val]);
    return { ref: id };
  }

  function encodeObject(id, val, queue) {
    if (Array.isArray(val)) {
      const size = val.length;
      const items = [];
      const limit = Math.min(size, maxItems);
      for (let i = 0; i < limit; i++) {
        items.push(i in val ? encodeValue(val[i], queue) : { text: "<empty>" });
      }
      const entry = { id, type: "Array", items, ordered: true };
      if (size > maxItems) entry.more = size - maxItems;
      return entry;
    }
    if (val instanceof Set) {
      const size = val.size;
      const items = [];
      for (const item of val) {
        if (items.length >= maxItems) break;
        items.push(encodeValue(item, queue));
      }
      const entry = { id, type: "Set", items, ordered: false };
      if (size > maxItems) entry.more = size - maxItems;
      return entry;
    }
    if (val instanceof Map) {
      const size = val.size;
      const pairs = [];
      for (const [k, v] of val) {
        if (pairs.length >= maxItems) break;
        pairs.push([encodeValue(k, queue), encodeValue(v, queue)]);
      }
      const entry = { id, type: "Map", pairs };
      if (size > maxItems) entry.more = size - maxItems;
      return entry;
    }
    const proto = Object.getPrototypeOf(val);
    const isPlain = proto === Object.prototype || proto === null;
    const keys = Object.keys(val);
    const size = keys.length;
    if (isPlain) {
      const pairs = [];
      for (let i = 0; i < Math.min(size, maxItems); i++) {
        const k = keys[i];
        pairs.push([encodeValue(k, queue), encodeValue(val[k], queue)]);
      }
      const entry = { id, type: "Object", pairs };
      if (size > maxItems) entry.more = size - maxItems;
      return entry;
    }
    const attributes = [];
    for (let i = 0; i < Math.min(size, maxItems); i++) {
      const k = keys[i];
      attributes.push([String(k), encodeValue(val[k], queue)]);
    }
    const typeName = val.constructor && val.constructor.name ? val.constructor.name : "Object";
    const entry = { id, type: typeName, attributes };
    if (size > maxItems) entry.more = size - maxItems;
    return entry;
  }

  function snapshot(event, line, readVars, returnedVal, file) {
    if (!active || truncated) return;
    if (steps.length >= maxSteps || valueCount >= maxValues) {
      truncated = true;
      throw new Error("__STUDYLUS_TRACE_TRUNCATED__");
    }
    const top = stack[stack.length - 1];
    if (top) {
      top.line = line;
      top.readVars = readVars;
    }
    const queue = [];
    const step = { event, line, output: outputText };
    if (file !== undefined) step.file = file;
    if (event === "return") {
      step.returned = encodeValue(returnedVal, queue);
    }
    const visibleFrames = stack.slice(-20);
    step.stack = visibleFrames.map((frame) => {
      const rawVars = frame.readVars ? frame.readVars() : [];
      const variables = [];
      for (const item of rawVars) {
        if (item[1][0]) {
          variables.push([item[0], encodeValue(item[1][1], queue)]);
        }
      }
      return { name: frame.name, line: frame.line, file: frame.file, variables };
    });
    const objects = new Map();
    while (queue.length > 0 && objects.size < maxObjects) {
      const [id, obj] = queue.shift();
      if (!objects.has(id)) {
        objects.set(id, encodeObject(id, obj, queue));
      }
    }
    step.objects = Array.from(objects.values());
    steps.push(step);
    stepCount += 1;
  }

  return {
    setActive(v) { active = Boolean(v); },
    resetOutput() { outputText = ""; },
    addOutput,
    logArgs,
    enter(name, line, readVars, file) {
      if (!active) return;
      stack.push({ name, line, readVars, file });
    },
    exit() {
      if (!active) return;
      stack.pop();
    },
    line(ln, readVars, file) {
      snapshot("line", ln, readVars, undefined, file);
    },
    ret(ln, val, readVars, file) {
      snapshot("return", ln, readVars, val, file);
      return val;
    },
    end(ln, readVars) {
      snapshot("end", ln, readVars, undefined);
    },
    result() {
      return { steps, truncated };
    }
  };
})`

const MAX_STEPS = 1_000
const MAX_VALUES = 150_000
const MAX_ITEMS = 30
const MAX_OBJECTS = 60
const MAX_TEXT = 200
const MAX_OUTPUT = 10_000

function collectPatternNames(pattern: acorn.Pattern | null | undefined, out: string[]): void {
  if (!pattern) return
  switch (pattern.type) {
    case 'Identifier':
      out.push(pattern.name)
      break
    case 'ObjectPattern':
      for (const prop of pattern.properties) {
        collectPatternNames(prop.type === 'Property' ? prop.value : prop.argument, out)
      }
      break
    case 'ArrayPattern':
      for (const elem of pattern.elements) collectPatternNames(elem, out)
      break
    case 'RestElement':
      collectPatternNames(pattern.argument, out)
      break
    case 'AssignmentPattern':
      collectPatternNames(pattern.left, out)
      break
  }
}

function collectDeclaredNamesInStmts(stmts: readonly acorn.Statement[]): string[] {
  const names: string[] = []
  for (const stmt of stmts) {
    if (stmt.type === 'VariableDeclaration') {
      for (const decl of stmt.declarations) collectPatternNames(decl.id, names)
    } else if (stmt.type === 'ClassDeclaration' && stmt.id) {
      names.push(stmt.id.name)
    }
  }
  return names
}

function collectHoistedVars(stmts: readonly acorn.Statement[]): string[] {
  const names: string[] = []
  const visit = (stmt: acorn.Statement | null | undefined): void => {
    if (!stmt) return
    switch (stmt.type) {
      case 'VariableDeclaration':
        if (stmt.kind === 'var') {
          for (const decl of stmt.declarations) collectPatternNames(decl.id, names)
        }
        break
      case 'BlockStatement':
        stmt.body.forEach(visit)
        break
      case 'IfStatement':
        visit(stmt.consequent)
        visit(stmt.alternate)
        break
      case 'WhileStatement':
      case 'DoWhileStatement':
      case 'LabeledStatement':
      case 'WithStatement':
        visit(stmt.body)
        break
      case 'ForStatement':
        if (stmt.init?.type === 'VariableDeclaration' && stmt.init.kind === 'var') {
          for (const decl of stmt.init.declarations) collectPatternNames(decl.id, names)
        }
        visit(stmt.body)
        break
      case 'ForInStatement':
      case 'ForOfStatement':
        if (stmt.left.type === 'VariableDeclaration' && stmt.left.kind === 'var') {
          for (const decl of stmt.left.declarations) collectPatternNames(decl.id, names)
        }
        visit(stmt.body)
        break
      case 'SwitchStatement':
        for (const sc of stmt.cases) sc.consequent.forEach(visit)
        break
      case 'TryStatement':
        visit(stmt.block)
        if (stmt.handler) visit(stmt.handler.body)
        visit(stmt.finalizer)
        break
    }
  }
  stmts.forEach(visit)
  return names
}

function makeReadVarsExpr(varNames: readonly string[]): acorn.ArrowFunctionExpression {
  const unique = [...new Set(varNames)].filter((n) => n !== '__T')
  const entries = unique
    .map((name) => `[${JSON.stringify(name)}, (() => { try { return [true, ${name}]; } catch (_) { return [false]; } })()]`)
    .join(', ')
  const prog = parseJs(`() => [${entries}]`)
  return (prog.body[0] as acorn.ExpressionStatement).expression as acorn.ArrowFunctionExpression
}

// File that is being instrumented; missing for main.js. Set by instrumentProgramForTrace, which runs synchronously.
let traceFile: string | undefined
const fileArguments = (): acorn.Literal[] =>
  traceFile === undefined ? [] : [{ type: 'Literal', start: 0, end: 0, value: traceFile, raw: JSON.stringify(traceFile) }]

function makeLineStmt(line: number, varNames: readonly string[]): acorn.Statement {
  const call: acorn.CallExpression = {
    type: 'CallExpression',
    start: 0,
    end: 0,
    optional: false,
    callee: {
      type: 'MemberExpression',
      start: 0,
      end: 0,
      computed: false,
      optional: false,
      object: { type: 'Identifier', start: 0, end: 0, name: '__T' },
      property: { type: 'Identifier', start: 0, end: 0, name: 'line' }
    },
    arguments: [
      { type: 'Literal', start: 0, end: 0, value: line, raw: String(line) },
      makeReadVarsExpr(varNames),
      ...fileArguments()
    ]
  }
  return { type: 'ExpressionStatement', start: 0, end: 0, expression: call }
}

function makeRetExpr(line: number, arg: acorn.Expression | null, varNames: readonly string[]): acorn.CallExpression {
  return {
    type: 'CallExpression',
    start: 0,
    end: 0,
    optional: false,
    callee: {
      type: 'MemberExpression',
      start: 0,
      end: 0,
      computed: false,
      optional: false,
      object: { type: 'Identifier', start: 0, end: 0, name: '__T' },
      property: { type: 'Identifier', start: 0, end: 0, name: 'ret' }
    },
    arguments: [
      { type: 'Literal', start: 0, end: 0, value: line, raw: String(line) },
      arg ?? { type: 'Identifier', start: 0, end: 0, name: 'undefined' },
      makeReadVarsExpr(varNames),
      ...fileArguments()
    ]
  }
}

function instrumentStatements(
  stmts: acorn.Statement[],
  frameVars: readonly string[],
  insideFunction: boolean,
  instrumentedFns: WeakSet<acorn.Function>
): acorn.Statement[] {
  const localBlockVars = collectDeclaredNamesInStmts(stmts)
  const scopeVars = [...new Set([...frameVars, ...localBlockVars])]
  const result: acorn.Statement[] = []

  for (const stmt of stmts) {
    const line = stmt.loc?.start.line ?? 1
    // Function declarations do not step at declaration time (matching Python def).
    if (stmt.type === 'FunctionDeclaration') {
      instrumentFunction(stmt, stmt.id?.name ?? '(anonymous)', false, instrumentedFns)
      result.push(stmt)
      continue
    }
    if (stmt.type === 'EmptyStatement') {
      continue
    }

    if (stmt.type === 'ReturnStatement') {
      instrumentExpr(stmt.argument, instrumentedFns)
      result.push(makeLineStmt(line, scopeVars))
      stmt.argument = makeRetExpr(line, stmt.argument ?? null, scopeVars)
      result.push(stmt)
      continue
    }

    result.push(makeLineStmt(line, scopeVars))
    instrumentStmtChildren(stmt, scopeVars, insideFunction, instrumentedFns)
    result.push(stmt)
  }

  return result
}

function ensureBlock(stmt: acorn.Statement): acorn.BlockStatement {
  if (stmt.type === 'BlockStatement') return stmt
  return { type: 'BlockStatement', start: stmt.start, end: stmt.end, loc: stmt.loc, body: [stmt] }
}

function instrumentStmtChildren(
  stmt: acorn.Statement,
  frameVars: readonly string[],
  insideFunction: boolean,
  instrumentedFns: WeakSet<acorn.Function>
): void {
  switch (stmt.type) {
    case 'ExpressionStatement':
      instrumentExpr(stmt.expression, instrumentedFns)
      break
    case 'VariableDeclaration':
      for (const decl of stmt.declarations) {
        if (
          decl.id.type === 'Identifier' &&
          decl.init &&
          (decl.init.type === 'FunctionExpression' || decl.init.type === 'ArrowFunctionExpression')
        ) {
          instrumentFunction(decl.init, decl.id.name, false, instrumentedFns)
        } else {
          instrumentExpr(decl.init, instrumentedFns)
        }
      }
      break
    case 'ThrowStatement':
      instrumentExpr(stmt.argument, instrumentedFns)
      break
    case 'BlockStatement':
      stmt.body = instrumentStatements(stmt.body, frameVars, insideFunction, instrumentedFns)
      break
    case 'IfStatement':
      instrumentExpr(stmt.test, instrumentedFns)
      stmt.consequent = ensureBlock(stmt.consequent)
      stmt.consequent.body = instrumentStatements(stmt.consequent.body, frameVars, insideFunction, instrumentedFns)
      if (stmt.alternate) {
        if (stmt.alternate.type === 'IfStatement') {
          const wrapped = ensureBlock(stmt.alternate)
          wrapped.body = instrumentStatements(wrapped.body, frameVars, insideFunction, instrumentedFns)
          stmt.alternate = wrapped
        } else {
          stmt.alternate = ensureBlock(stmt.alternate)
          stmt.alternate.body = instrumentStatements(stmt.alternate.body, frameVars, insideFunction, instrumentedFns)
        }
      }
      break
    case 'WhileStatement':
    case 'DoWhileStatement':
      instrumentExpr(stmt.test, instrumentedFns)
      stmt.body = ensureBlock(stmt.body)
      stmt.body.body = instrumentStatements(stmt.body.body, frameVars, insideFunction, instrumentedFns)
      if (stmt.body.body.length === 0) {
        stmt.body.body.push(makeLineStmt(stmt.loc?.start.line ?? 1, frameVars))
      }
      break
    case 'ForStatement': {
      const initVars: string[] = []
      if (stmt.init) {
        if (stmt.init.type === 'VariableDeclaration') {
          for (const decl of stmt.init.declarations) {
            collectPatternNames(decl.id, initVars)
            instrumentExpr(decl.init, instrumentedFns)
          }
        } else {
          instrumentExpr(stmt.init, instrumentedFns)
        }
      }
      instrumentExpr(stmt.test, instrumentedFns)
      instrumentExpr(stmt.update, instrumentedFns)
      const forVars = [...frameVars, ...initVars]
      stmt.body = ensureBlock(stmt.body)
      stmt.body.body = instrumentStatements(
        stmt.body.body,
        forVars,
        insideFunction,
        instrumentedFns
      )
      if (stmt.body.body.length === 0) {
        stmt.body.body.push(makeLineStmt(stmt.loc?.start.line ?? 1, forVars))
      }
      break
    }
    case 'ForInStatement':
    case 'ForOfStatement': {
      const loopVars: string[] = []
      if (stmt.left.type === 'VariableDeclaration') {
        for (const decl of stmt.left.declarations) collectPatternNames(decl.id, loopVars)
      }
      instrumentExpr(stmt.right, instrumentedFns)
      const forInVars = [...frameVars, ...loopVars]
      stmt.body = ensureBlock(stmt.body)
      stmt.body.body = instrumentStatements(
        stmt.body.body,
        forInVars,
        insideFunction,
        instrumentedFns
      )
      if (stmt.body.body.length === 0) {
        stmt.body.body.push(makeLineStmt(stmt.loc?.start.line ?? 1, forInVars))
      }
      break
    }
    case 'SwitchStatement': {
      instrumentExpr(stmt.discriminant, instrumentedFns)
      const switchVars = [...frameVars]
      for (const sc of stmt.cases) {
        switchVars.push(...collectDeclaredNamesInStmts(sc.consequent))
      }
      for (const sc of stmt.cases) {
        if (sc.test) instrumentExpr(sc.test, instrumentedFns)
        sc.consequent = instrumentStatements(sc.consequent, switchVars, insideFunction, instrumentedFns)
      }
      break
    }
    case 'TryStatement':
      stmt.block.body = instrumentStatements(stmt.block.body, frameVars, insideFunction, instrumentedFns)
      if (stmt.handler) {
        const catchVars: string[] = []
        if (stmt.handler.param) collectPatternNames(stmt.handler.param, catchVars)
        stmt.handler.body.body = instrumentStatements(
          stmt.handler.body.body,
          [...frameVars, ...catchVars],
          insideFunction,
          instrumentedFns
        )
      }
      if (stmt.finalizer) {
        stmt.finalizer.body = instrumentStatements(stmt.finalizer.body, frameVars, insideFunction, instrumentedFns)
      }
      break
    case 'ClassDeclaration':
      for (const elem of stmt.body.body) {
        if (elem.type === 'MethodDefinition') {
          const name =
            !elem.computed && elem.key.type === 'Identifier' ? elem.key.name : '(method)'
          instrumentFunction(elem.value, name, elem.kind === 'constructor', instrumentedFns)
        } else if (elem.type === 'PropertyDefinition' && elem.value) {
          instrumentExpr(elem.value, instrumentedFns)
        }
      }
      break
    case 'LabeledStatement':
      stmt.body = ensureBlock(stmt.body)
      stmt.body.body = instrumentStatements(stmt.body.body, frameVars, insideFunction, instrumentedFns)
      break
  }
}

function instrumentExpr(node: acorn.Node | null | undefined, instrumentedFns: WeakSet<acorn.Function>): void {
  if (!node || typeof node !== 'object') return
  if (node.type === 'FunctionExpression' || node.type === 'ArrowFunctionExpression') {
    const fn = node as acorn.FunctionExpression | acorn.ArrowFunctionExpression
    const name = fn.type === 'FunctionExpression' && fn.id ? fn.id.name : '(anonymous)'
    instrumentFunction(fn, name, false, instrumentedFns)
    return
  }
  if (node.type === 'VariableDeclarator') {
    const vd = node as acorn.VariableDeclarator
    if (
      vd.id.type === 'Identifier' &&
      vd.init &&
      (vd.init.type === 'FunctionExpression' || vd.init.type === 'ArrowFunctionExpression')
    ) {
      instrumentFunction(vd.init, vd.id.name, false, instrumentedFns)
      return
    }
  }
  for (const key of Object.keys(node)) {
    if (key === 'loc' || key === 'start' || key === 'end') continue
    const val = (node as unknown as Record<string, unknown>)[key]
    if (Array.isArray(val)) {
      for (const item of val) {
        if (item && typeof item === 'object' && typeof (item as { type?: unknown }).type === 'string') {
          instrumentExpr(item as acorn.Node, instrumentedFns)
        }
      }
    } else if (val && typeof val === 'object' && typeof (val as { type?: unknown }).type === 'string') {
      instrumentExpr(val as acorn.Node, instrumentedFns)
    }
  }
}

function instrumentFunction(
  fn: acorn.Function,
  fnName: string,
  isConstructor: boolean,
  instrumentedFns: WeakSet<acorn.Function>
): void {
  if (instrumentedFns.has(fn)) return
  instrumentedFns.add(fn)
  const startLine = fn.loc?.start.line ?? 1
  const endLine = fn.loc?.end.line ?? startLine
  const paramVars: string[] = []
  for (const param of fn.params) collectPatternNames(param, paramVars)

  let bodyBlock: acorn.BlockStatement
  if (fn.body.type === 'BlockStatement') {
    bodyBlock = fn.body
  } else {
    const expr = fn.body
    bodyBlock = {
      type: 'BlockStatement',
      start: expr.start,
      end: expr.end,
      loc: expr.loc,
      body: [{ type: 'ReturnStatement', start: expr.start, end: expr.end, loc: expr.loc, argument: expr }]
    }
    if (fn.type === 'ArrowFunctionExpression') fn.expression = false
    fn.body = bodyBlock
  }

  const hoisted = collectHoistedVars(bodyBlock.body)
  const initialVars = [...new Set([...paramVars, ...hoisted])]
  const instrumentedBody = instrumentStatements(bodyBlock.body, initialVars, true, instrumentedFns)

  const enterStmt = parseJs(
    `__T.enter(${JSON.stringify(fnName)}, ${startLine}, () => []${traceFile === undefined ? '' : `, ${JSON.stringify(traceFile)}`});`
  ).body[0] as acorn.Statement
  const exitStmt = parseJs('__T.exit();').body[0] as acorn.Statement
  const readInitial = makeReadVarsExpr(initialVars)
  ;(
    ((enterStmt as acorn.ExpressionStatement).expression as acorn.CallExpression).arguments[2]
  ) = readInitial

  if (!isConstructor) {
    const implicitReturn: acorn.ReturnStatement = {
      type: 'ReturnStatement',
      start: 0,
      end: 0,
      argument: makeRetExpr(endLine, null, initialVars)
    }
    instrumentedBody.push(implicitReturn)
  }

  const tryStmt: acorn.TryStatement = {
    type: 'TryStatement',
    start: 0,
    end: 0,
    block: { type: 'BlockStatement', start: 0, end: 0, body: instrumentedBody },
    handler: null,
    finalizer: { type: 'BlockStatement', start: 0, end: 0, body: [exitStmt] }
  }

  bodyBlock.body = [enterStmt, tryStmt]
}

/**
 * module: the code is an ES module next to other files (imports and exports stay). file: name of an extra file,
 * its steps and frames carry it. Exported declarations are instrumented as plain declarations and exported again
 * in one list at the end; shortcut: an anonymous `export default` is kept as it is and not traced.
 */
function instrumentProgramForTrace(
  code: string,
  includeModuleFrame: boolean,
  module = false,
  file?: string
): { code: string; topNames: string[] } {
  traceFile = file
  try {
    return instrumentProgram(code, includeModuleFrame, module)
  } finally {
    traceFile = undefined
  }
}

function instrumentProgram(code: string, includeModuleFrame: boolean, module: boolean): { code: string; topNames: string[] } {
  const tree = parseJs(code, module)
  const copy = structuredClone(tree) as acorn.Program
  const topNames = collectTopLevelNames(copy)
  const kept: acorn.Program['body'] = []
  const exported: string[] = []
  const stmts: acorn.Statement[] = []
  for (const node of copy.body) {
    let declaration: acorn.Statement | undefined
    if (node.type === 'ExportNamedDeclaration' && node.declaration) {
      declaration = node.declaration as acorn.Statement
      exported.push(...collectTopLevelNames({ body: [declaration] } as acorn.Program))
    } else if (
      node.type === 'ExportDefaultDeclaration' &&
      (node.declaration.type === 'FunctionDeclaration' || node.declaration.type === 'ClassDeclaration') &&
      node.declaration.id
    ) {
      declaration = node.declaration
      exported.push(`${node.declaration.id.name} as default`)
    }
    if (declaration) stmts.push(declaration)
    else if (node.type === 'ImportDeclaration' || node.type.startsWith('Export')) kept.push(node)
    else stmts.push(node as acorn.Statement)
  }
  const id = (name: string): acorn.Identifier => ({ type: 'Identifier', start: 0, end: 0, name })
  const exportList: acorn.Program['body'] =
    exported.length > 0
      ? [
          {
            type: 'ExportNamedDeclaration',
            start: 0,
            end: 0,
            declaration: null,
            source: null,
            attributes: [],
            specifiers: exported.map((entry) => {
              const [local, alias] = entry.split(' as ')
              return { type: 'ExportSpecifier', start: 0, end: 0, local: id(local!), exported: id(alias ?? local!) }
            })
          }
        ]
      : []
  const topVars = [
    ...new Set([...collectDeclaredNamesInStmts(stmts), ...collectHoistedVars(stmts)])
  ]

  const instrumentedFns = new WeakSet<acorn.Function>()
  const instrumentedBody = instrumentStatements(stmts, topVars, false, instrumentedFns)
  if (!includeModuleFrame) {
    copy.body = [...kept, ...instrumentedBody, ...exportList]
    return { code: generate(copy), topNames }
  }

  const lastLine =
    stmts[stmts.length - 1]?.loc?.end.line ??
    Math.max(1, code.trimEnd().split(/\r?\n/).length)
  const endStmt: acorn.Statement = {
    type: 'ExpressionStatement',
    start: 0,
    end: 0,
    expression: {
      type: 'CallExpression',
      start: 0,
      end: 0,
      optional: false,
      callee: {
        type: 'MemberExpression',
        start: 0,
        end: 0,
        computed: false,
        optional: false,
        object: { type: 'Identifier', start: 0, end: 0, name: '__T' },
        property: { type: 'Identifier', start: 0, end: 0, name: 'end' }
      },
      arguments: [
        { type: 'Literal', start: 0, end: 0, value: lastLine, raw: String(lastLine) },
        makeReadVarsExpr(topVars)
      ]
    }
  }
  instrumentedBody.push(endStmt)
  if (module) {
    // No try/finally here: the declarations must stay at the top level of the module to be exported.
    const frame = parseJs('__T.enter("<module>", 1, () => []);').body
    const leave = parseJs('__T.exit();').body
    instrumentedBody.unshift(...(frame as acorn.Statement[]))
    instrumentedBody.push(...(leave as acorn.Statement[]))
  }
  copy.body = [...kept, ...instrumentedBody, ...exportList]
  return { code: generate(copy), topNames }
}

export function recordJsTrace(
  qjs: QuickJSWASMModule,
  code: string,
  testsCode: string,
  target: string | null,
  timeoutMs = 5_000,
  files?: JsFiles
): Trace {
  const modules = hasJsFiles(files)
  const jsonError = checkJsonImports(code, files)
  if (jsonError) {
    return { steps: [], truncated: false, error: `${jsonError.name}: ${jsonError.message}${jsonError.file ? ` (${jsonError.file}, line ${jsonError.line})` : ` (line ${jsonError.line})`}` }
  }
  try {
    parseJs(code, modules)
  } catch (error) {
    const err = error as SyntaxError & { loc?: { line: number } }
    const msg = err.message.replace(/\s*\(\d+:\d+\)\s*$/, '')
    return {
      steps: [],
      truncated: false,
      error: `SyntaxError: ${msg}${err.loc?.line ? ` (line ${err.loc.line})` : ''}`
    }
  }

  const isProgramTest = target !== null && collectTopLevelNames(parseJs(testsCode)).includes('runProgram')
  const includeModuleFrame = target === null || isProgramTest
  const { code: instrumented, topNames } = instrumentProgramForTrace(code, includeModuleFrame, modules)
  // The other .js files are traced too: their steps and frames carry the file name. A file with a syntax error
  // stays as it is, QuickJS then reports it with the file name.
  const tracedFiles = Object.fromEntries(
    Object.entries(files ?? {}).map(([name, source]) => {
      if (!name.endsWith('.js')) return [name, source]
      try {
        return [name, instrumentProgramForTrace(source, false, true, name).code]
      } catch {
        return [name, source]
      }
    })
  )

  let traceOutput: Trace = { steps: [], truncated: false }
  let capturedError: string | undefined

  withQuickJSContext(qjs, { timeoutMs }, (ctx, rt) => {
    const setupRes = ctx.evalCode(
      `globalThis.__T = (${TRACE_RUNTIME_SCRIPT})(${MAX_STEPS}, ${MAX_VALUES}, ${MAX_ITEMS}, ${MAX_OBJECTS}, ${MAX_TEXT}, ${MAX_OUTPUT});`,
      '__trace_runtime__.js',
      { type: 'global' }
    )
    if (setupRes.error) {
      const info = readJsError(ctx, setupRes.error)
      setupRes.error.dispose()
      capturedError = formatJsErrorMessage(info)
      return
    }
    setupRes.value.dispose()

    const modProps = topNames
      .map((name) => `get ${name}() { try { return ${name}; } catch (_) { return undefined; } }`)
      .join(', ')

    let runnerScript: string
    let evalMain: QuickJSHandle | undefined
    if (modules) {
      installJsModules(rt, tracedFiles)
      evalMain = ctx.newFunction('__studylusEvalMain', () => {
        const res = ctx.evalCode(instrumented, 'main.js', { type: 'module' })
        return res.error ? { error: res.error } : res.value
      })
      ctx.setProp(ctx.global, '__studylusEvalMain', evalMain)
    }
    const consoleSnippet = `
      const console = {
        log: (...args) => __T.logArgs(...args),
        info: (...args) => __T.logArgs(...args),
        warn: (...args) => __T.logArgs(...args),
        error: (...args) => __T.logArgs(...args)
      };
    `
    const globalConsole = `
      globalThis.console = {
        log: (...args) => __T.logArgs(...args),
        info: (...args) => __T.logArgs(...args),
        warn: (...args) => __T.logArgs(...args),
        error: (...args) => __T.logArgs(...args)
      };
    `
    if (modules && target === null) {
      runnerScript = `
        ${globalConsole}
        globalThis.readline = () => { throw new Error("readline() does not work in the step view"); };
        __T.setActive(true);
        try { __studylusEvalMain(); } finally { __T.setActive(false); }
      `
    } else if (modules && isProgramTest) {
      runnerScript = `
        ${globalConsole}
        ${testsCode}
        function __runTracedProgram(...inputs) {
          const pending = inputs.map(String);
          globalThis.readline = (prompt = "") => {
            if (prompt) __T.addOutput(String(prompt));
            if (pending.length === 0) throw new Error("EOFError: the program asks for more input than this test types");
            const line = pending.shift();
            __T.addOutput(line + "\\n");
            return line;
          };
          __studylusEvalMain();
        }
        runProgram(__runTracedProgram, (name, fn) => {
          if (name === ${JSON.stringify(target)}) {
            __T.resetOutput();
            __T.setActive(true);
            try { fn(); } finally { __T.setActive(false); }
          }
        });
      `
    } else if (modules) {
      runnerScript = `
        ${globalConsole}
        globalThis.readline = () => { throw new Error("readline() does not work in the step view"); };
        __T.setActive(false);
        const __mod = new Proxy(__studylusEvalMain(), ${MISSING_FUNCTION_HANDLER});
        ${testsCode}
        run(__mod, (name, fn) => {
          if (name === ${JSON.stringify(target)}) {
            __T.resetOutput();
            __T.setActive(true);
            try { fn(); } finally { __T.setActive(false); }
          }
        });
      `
    } else if (target === null) {
      runnerScript = `
        ${consoleSnippet}
        const readline = () => { throw new Error("readline() does not work in the step view"); };
        __T.setActive(true);
        __T.enter("<module>", 1, () => []);
        try {
          ${instrumented}
        } finally {
          __T.exit();
          __T.setActive(false);
        }
      `
    } else if (isProgramTest) {
      runnerScript = `
        ${testsCode}
        function __runTracedProgram(...inputs) {
          const pending = inputs.map(String);
          ${consoleSnippet}
          const readline = (prompt = "") => {
            if (prompt) __T.addOutput(String(prompt));
            if (pending.length === 0) throw new Error("EOFError: the program asks for more input than this test types");
            const line = pending.shift();
            __T.addOutput(line + "\\n");
            return line;
          };
          __T.enter("<module>", 1, () => []);
          try {
            ${instrumented}
          } finally {
            __T.exit();
          }
        }
        runProgram(__runTracedProgram, (name, fn) => {
          if (name === ${JSON.stringify(target)}) {
            __T.resetOutput();
            __T.setActive(true);
            try { fn(); } finally { __T.setActive(false); }
          }
        });
      `
    } else {
      runnerScript = `
        ${consoleSnippet}
        const readline = () => { throw new Error("readline() does not work in the step view"); };
        __T.setActive(false);
        ${instrumented}
        const __mod = new Proxy({${modProps}}, {
          get(t, p) {
            if (typeof p === "string" && !Object.prototype.hasOwnProperty.call(t, p)) {
              throw new Error("Function '" + p + "' not found");
            }
            return Reflect.get(t, p);
          }
        });
        ${testsCode}
        run(__mod, (name, fn) => {
          if (name === ${JSON.stringify(target)}) {
            __T.resetOutput();
            __T.setActive(true);
            try { fn(); } finally { __T.setActive(false); }
          }
        });
      `
    }

    const evalRes = ctx.evalCode(`(function () { ${runnerScript} })()`, modules ? 'tests.js' : 'main.js', { type: 'global' })
    if (evalRes.error) {
      const info = readJsError(ctx, evalRes.error)
      evalRes.error.dispose()
      if (!info.message.includes('__STUDYLUS_TRACE_TRUNCATED__')) {
        capturedError = formatJsErrorMessage(info)
      }
    } else {
      evalRes.value.dispose()
    }

    const readRes = ctx.evalCode('JSON.stringify(__T.result())', '__trace_read__.js', { type: 'global' })
    if (readRes.error) {
      readRes.error.dispose()
    } else {
      traceOutput = JSON.parse(ctx.getString(readRes.value)) as Trace
      readRes.value.dispose()
    }
    evalMain?.dispose()
  })

  if (capturedError) {
    traceOutput.error = capturedError
  }
  return traceOutput
}
