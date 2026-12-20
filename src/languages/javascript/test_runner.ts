import type * as acorn from 'acorn'
import type { QuickJSWASMModule } from 'quickjs-emscripten-core'
import type { ExerciseConstraints, TestCaseResult, TestRunResult } from '../../shared/exercise'
import { sameOutputText } from '../../shared/topic'
import { checkJsonImports, collectTopLevelNames, jsSources, parseJs } from './lint'
import {
  extractFirstUserLocation,
  formatJsErrorMessage,
  hasJsFiles,
  installJsModules,
  type JsErrorInfo,
  type JsFiles,
  readJsError,
  runJsProgramSync,
  withQuickJSContext
} from './quickjs'

export interface ConstraintViolation {
  rule: 'forbidden-shortcut' | 'recursion-required'
  line: number
  /** Missing: main.js. */
  file?: string
  detail: string
}

export interface RawJsTestEntry {
  name: string
  passed: boolean
  output: boolean
  expectedText: string
  actualText?: string
  actualIsUndefined: boolean
  actualIsEmptyOutput: boolean
  error?: JsErrorInfo
}

export interface JsTestInternalResult {
  result: TestRunResult
  rawEntries: RawJsTestEntry[]
  topLevelError?: JsErrorInfo
  isProgram: boolean
  hasGrow: boolean
}

const VALUE_HELPERS_SCRIPT = `(function () {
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

  function deepEqual(a, b, seen) {
    if (Object.is(a, b)) return true;
    if (a === 0 && b === 0) return true;
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (a instanceof Date || b instanceof Date) {
      return a instanceof Date && b instanceof Date && Object.is(a.getTime(), b.getTime());
    }
    if (a instanceof RegExp || b instanceof RegExp) {
      return a instanceof RegExp && b instanceof RegExp && a.source === b.source && a.flags === b.flags;
    }
    if (a instanceof Set || b instanceof Set) {
      if (!(a instanceof Set && b instanceof Set) || a.size !== b.size) return false;
      for (const item of a) {
        if (!b.has(item)) return false;
      }
      return true;
    }
    if (a instanceof Map || b instanceof Map) {
      if (!(a instanceof Map && b instanceof Map) || a.size !== b.size) return false;
      for (const [k, v] of a) {
        if (!b.has(k) || !deepEqual(v, b.get(k), seen)) return false;
      }
      return true;
    }
    const pair = seen.get(a);
    if (pair && pair.has(b)) return true;
    let set = pair;
    if (!set) { set = new Set(); seen.set(a, set); }
    set.add(b);
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if ((i in a) !== (i in b) || !deepEqual(a[i], b[i], seen)) return false;
      }
      return true;
    }
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    for (const key of keysA) {
      if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
      if (!deepEqual(a[key], b[key], seen)) return false;
    }
    return true;
  }

  return {
    formatValue: (v) => fmtNested(v, new Set()),
    deepEqual: (a, b) => deepEqual(a, b, new WeakMap())
  };
})()`

function walkEstree(node: unknown, visit: (n: acorn.Node) => void): void {
  if (!node || typeof node !== 'object') return
  if (Array.isArray(node)) {
    for (const item of node) walkEstree(item, visit)
    return
  }
  const maybeNode = node as { type?: unknown }
  if (typeof maybeNode.type === 'string') {
    visit(node as acorn.Node)
  }
  for (const key of Object.keys(node)) {
    if (key === 'loc' || key === 'start' || key === 'end') continue
    const val = (node as Record<string, unknown>)[key]
    if (val && typeof val === 'object') walkEstree(val, visit)
  }
}

function calledNames(fnNode: acorn.Node): Set<string> {
  const names = new Set<string>()
  walkEstree(fnNode, (node) => {
    if (node.type !== 'CallExpression') return
    const { callee } = node as acorn.CallExpression
    if (callee.type === 'Identifier') names.add(callee.name)
  })
  return names
}

/** Every named function below the node, with the names it calls. */
function collectCalls(root: acorn.Node): Map<string, Set<string>> {
  const calls = new Map<string, Set<string>>()
  const add = (name: string, fnNode: acorn.Node) => calls.set(name, new Set([...(calls.get(name) ?? []), ...calledNames(fnNode)]))
  walkEstree(root, (node) => {
    if (node.type === 'FunctionDeclaration' || node.type === 'FunctionExpression') {
      const fn = node as acorn.FunctionDeclaration | acorn.FunctionExpression
      if (fn.id) add(fn.id.name, fn)
    } else if (node.type === 'VariableDeclarator') {
      const { id, init } = node as acorn.VariableDeclarator
      if (id.type === 'Identifier' && (init?.type === 'FunctionExpression' || init?.type === 'ArrowFunctionExpression')) add(id.name, init)
    }
  })
  return calls
}

function isEmptyFnBody(fnNode: acorn.Function): boolean {
  if (fnNode.body.type !== 'BlockStatement') return false
  return fnNode.body.body.every(
    (stmt) =>
      stmt.type === 'EmptyStatement' ||
      (stmt.type === 'ReturnStatement' && stmt.argument === null)
  )
}

/** Whether the function, a function inside it or a helper it calls gets back to itself. */
function hasRecursion(program: acorn.Program, fnNode: acorn.Function, fnName: string): boolean {
  const calls = collectCalls(program)
  const reached = (names: Iterable<string>) => {
    const found = new Set<string>()
    const pending = [...names]
    while (pending.length > 0) {
      const name = pending.pop()!
      if (!calls.has(name) || found.has(name)) continue
      found.add(name)
      pending.push(...calls.get(name)!)
    }
    return found
  }
  return [...reached([fnName, ...collectCalls(fnNode).keys()])].some((name) => reached(calls.get(name)!).has(name))
}

/** `export function f` and `export const f = …` declare f like the plain forms. */
function unwrapExport(stmt: acorn.Program['body'][number]): acorn.Node {
  if ((stmt.type === 'ExportNamedDeclaration' || stmt.type === 'ExportDefaultDeclaration') && stmt.declaration) {
    return stmt.declaration
  }
  return stmt
}

export function findNamedFunction(
  program: acorn.Program,
  name: string
): { node: acorn.Function; name: string; line: number } | undefined {
  for (const stmt of program.body.map(unwrapExport) as acorn.Statement[]) {
    if (stmt.type === 'FunctionDeclaration' && stmt.id?.name === name) {
      return { node: stmt, name, line: stmt.loc?.start.line ?? 1 }
    }
    if (stmt.type === 'VariableDeclaration') {
      for (const decl of stmt.declarations) {
        if (
          decl.id.type === 'Identifier' &&
          decl.id.name === name &&
          decl.init &&
          (decl.init.type === 'FunctionExpression' || decl.init.type === 'ArrowFunctionExpression')
        ) {
          return { node: decl.init, name, line: decl.loc?.start.line ?? stmt.loc?.start.line ?? 1 }
        }
      }
    }
  }
  let nestedFound: { node: acorn.Function; name: string; line: number } | undefined
  walkEstree(program, (node) => {
    if (nestedFound) return
    if (node.type === 'FunctionDeclaration' && (node as acorn.FunctionDeclaration).id?.name === name) {
      const decl = node as acorn.FunctionDeclaration
      nestedFound = { node: decl, name, line: decl.loc?.start.line ?? 1 }
    }
  })
  return nestedFound
}

export function findPrimaryFunctionName(program: acorn.Program): string | undefined {
  for (const stmt of program.body.map(unwrapExport) as acorn.Statement[]) {
    if (stmt.type === 'FunctionDeclaration' && stmt.id) return stmt.id.name
    if (stmt.type === 'VariableDeclaration') {
      for (const decl of stmt.declarations) {
        if (
          decl.id.type === 'Identifier' &&
          decl.init &&
          (decl.init.type === 'FunctionExpression' || decl.init.type === 'ArrowFunctionExpression')
        ) {
          return decl.id.name
        }
      }
    }
  }
  return undefined
}

export function findJsConstraintViolations(
  program: acorn.Program,
  constraints: ExerciseConstraints | undefined,
  skipEmptyRecursion = false
): ConstraintViolation[] {
  if (!constraints) return []
  const forbiddenCalls = new Set(constraints.forbiddenCalls ?? [])
  const forbiddenMethods = new Set(constraints.forbiddenMethods ?? [])
  const requireRecursion = constraints.requireRecursion

  const shortcutHits: ConstraintViolation[] = []
  walkEstree(program, (node) => {
    if (node.type !== 'CallExpression') return
    const call = node as acorn.CallExpression
    const line = call.loc?.start.line ?? 1
    if (call.callee.type === 'Identifier' && forbiddenCalls.has(call.callee.name)) {
      shortcutHits.push({
        rule: 'forbidden-shortcut',
        line,
        detail: `${call.callee.name}()`
      })
    } else if (call.callee.type === 'MemberExpression') {
      const prop = call.callee.property
      let propName: string | undefined
      if (!call.callee.computed && prop.type === 'Identifier') {
        propName = prop.name
      } else if (call.callee.computed && prop.type === 'Literal' && typeof prop.value === 'string') {
        propName = prop.value
      }
      if (propName && forbiddenMethods.has(propName)) {
        shortcutHits.push({
          rule: 'forbidden-shortcut',
          line,
          detail: `.${propName}()`
        })
      }
    }
  })

  shortcutHits.sort((a, b) => a.line - b.line || a.detail.localeCompare(b.detail))
  if (shortcutHits.length > 0) return shortcutHits

  if (requireRecursion) {
    const target = findNamedFunction(program, requireRecursion)
    if (target && !hasRecursion(program, target.node, target.name)) {
      if (!(skipEmptyRecursion && isEmptyFnBody(target.node))) {
        return [{ rule: 'recursion-required', line: target.line, detail: target.name }]
      }
    }
  }
  return []
}

/** Proxy handler: asking the learner's code for a function it does not have fails with a clear message. */
export const MISSING_FUNCTION_HANDLER = `{ get(t, p) { if (typeof p === 'string' && !Object.prototype.hasOwnProperty.call(t, p)) { const e = new Error("Function '" + p + "' not found"); e.__studylusMissingFn = true; throw e; } return Reflect.get(t, p); } }`

function buildModuleExportsWrapper(topLevelNames: readonly string[]): string {
  const getters = topLevelNames.map(
    (name) =>
      `get ${name}() { try { return ${name}; } catch (_) { return undefined; } }`
  )
  return `\n;new Proxy({${getters.join(', ')}}, ${MISSING_FUNCTION_HANDLER})`
}

function formatCaseError(info: JsErrorInfo): string {
  if (info.name === 'Error' && /^Function '[^']+' not found$/.test(info.message)) {
    return info.message
  }
  return formatJsErrorMessage(info)
}

export function runJsTestsInternal(
  qjs: QuickJSWASMModule,
  code: string,
  testsCode: string,
  constraints?: ExerciseConstraints,
  timeoutMs = 5_000,
  files?: JsFiles,
  /** Files the learner may edit; constraints skip the others. Missing: all of files. */
  editable?: readonly string[]
): JsTestInternalResult {
  const modules = hasJsFiles(files)
  const failed = (error: string): JsTestInternalResult => ({
    result: { passed: false, cases: [], error },
    rawEntries: [],
    isProgram: false,
    hasGrow: false
  })
  let userAst: acorn.Program | undefined
  const extraAsts: [file: string, ast: acorn.Program][] = []
  for (const [file, source] of jsSources(code, files)) {
    try {
      const ast = parseJs(source, modules)
      if (file === 'main.js') userAst = ast
      else if (editable === undefined || editable.includes(file)) extraAsts.push([file, ast])
    } catch (error) {
      const err = error as SyntaxError & { loc?: { line: number } }
      const line = err.loc?.line
      const msg = err.message.replace(/\s*\(\d+:\d+\)\s*$/, '')
      const where = [file !== 'main.js' ? file : '', line !== undefined ? `line ${line}` : ''].filter(Boolean).join(', ')
      return failed(`SyntaxError: ${msg}${where ? ` (${where})` : ''}`)
    }
  }
  const jsonError = checkJsonImports(code, files)
  if (jsonError) return failed(formatJsErrorMessage(jsonError))
  if (!userAst) return failed('SyntaxError: main.js is missing')

  let testsAst: acorn.Program
  try {
    testsAst = parseJs(testsCode)
  } catch (error) {
    return {
      result: { passed: false, cases: [], error: `Invalid tests.js: ${String(error)}` },
      rawEntries: [],
      isProgram: false,
      hasGrow: false
    }
  }

  const testNames = collectTopLevelNames(testsAst)
  const isProgram = testNames.includes('runProgram')
  const hasGrow = testNames.includes('grow')
  const topLevelNames = collectTopLevelNames(userAst)
  const violations = [
    ...findJsConstraintViolations(userAst, constraints, false),
    ...extraAsts.flatMap(([file, ast]) =>
      findJsConstraintViolations(ast, constraints, false).map((v) => ({ ...v, file }))
    )
  ]

  const rawEntries: RawJsTestEntry[] = []
  let topLevelError: JsErrorInfo | undefined
  const deadline = Date.now() + timeoutMs

  const remainingMs = () => Math.max(1, deadline - Date.now())

  withQuickJSContext(qjs, { timeoutMs }, (ctx, rt) => {
    const runProgramFn = ctx.newFunction('__studylusRunProgram', (inputsJsonHandle) => {
      const inputs = JSON.parse(ctx.getString(inputsJsonHandle)) as string[]
      const pending = inputs.map((item) => String(item))
      let captured = ''
      const progRes = runJsProgramSync(qjs, code, {
        timeoutMs: remainingMs(),
        onOutput: (chunk) => {
          captured += chunk
        },
        readLine: () => {
          if (pending.length === 0) {
            throw new Error('EOFError: the program asks for more input than this test provides')
          }
          return pending.shift()!
        }
      }, files)
      if (progRes.error) {
        return ctx.newString(JSON.stringify({ ok: false, error: progRes.error }))
      }
      return ctx.newString(JSON.stringify({ ok: true, output: captured }))
    })
    ctx.setProp(ctx.global, '__studylusRunProgram', runProgramFn)
    runProgramFn.dispose()

    const userModExpr = isProgram
      ? 'null'
      : (() => {
          if (modules) installJsModules(rt, files)
          // With files, the tests get what main.js exports; without, what it declares at the top level.
          const modRes = modules
            ? ctx.evalCode(code, 'main.js', { type: 'module' })
            : ctx.evalCode(`"use strict";${code}${buildModuleExportsWrapper(topLevelNames)}`, 'main.js', { type: 'global' })
          if (modRes.error) {
            topLevelError = readJsError(ctx, modRes.error)
            modRes.error.dispose()
            return null
          }
          ctx.setProp(ctx.global, '__studylusUserMod', modRes.value)
          modRes.value.dispose()
          return modules ? `new Proxy(__studylusUserMod, ${MISSING_FUNCTION_HANDLER})` : '__studylusUserMod'
        })()

    if (userModExpr === null) return

    const harnessCode = `(function () {
      const __H = ${VALUE_HELPERS_SCRIPT};
      ${testsCode}
      const __entries = [];
      function __testCase(name, fn, expected) {
        const entry = {
          name: String(name),
          passed: false,
          output: ${isProgram ? 'true' : 'false'},
          expectedText: ${isProgram ? 'typeof expected === "string" ? expected : __H.formatValue(expected)' : '__H.formatValue(expected)'},
          actualIsUndefined: false,
          actualIsEmptyOutput: false
        };
        try {
          const actual = fn();
          if (${isProgram ? 'true' : 'false'}) {
            entry.actualText = typeof actual === "string" ? actual : __H.formatValue(actual);
            entry.actualIsEmptyOutput = entry.actualText === "";
          } else {
            entry.actualIsUndefined = actual === undefined;
            entry.actualText = __H.formatValue(actual);
            entry.passed = __H.deepEqual(actual, expected);
          }
        } catch (err) {
          if (err && err.__programError) {
            entry.error = err.__programError;
          } else {
            entry.error = {
              name: err && err.name ? String(err.name) : "Error",
              message: err && err.message ? String(err.message) : String(err),
              stack: err && err.stack ? String(err.stack) : ""
            };
          }
        }
        __entries.push(entry);
      }
      function __invokeProgram(...inputs) {
        const raw = JSON.parse(__studylusRunProgram(JSON.stringify(inputs)));
        if (!raw.ok) {
          const e = new Error(raw.error.message || "Program error");
          e.__programError = raw.error;
          throw e;
        }
        return raw.output;
      }
      try {
        if (${isProgram ? 'true' : 'false'}) {
          runProgram(__invokeProgram, __testCase);
        } else {
          run(${userModExpr}, __testCase);
        }
      } catch (err) {
        __entries.__topError = {
          name: err && err.name ? String(err.name) : "Error",
          message: err && err.message ? String(err.message) : String(err),
          stack: err && err.stack ? String(err.stack) : ""
        };
      }
      return JSON.stringify({ entries: __entries, topError: __entries.__topError || null });
    })()`
    const runRes = ctx.evalCode(harnessCode, 'tests.js', { type: 'global' })
    if (runRes.error) {
      topLevelError = readJsError(ctx, runRes.error)
      runRes.error.dispose()
      return
    }
    const parsed = JSON.parse(ctx.getString(runRes.value)) as {
      entries: (Omit<RawJsTestEntry, 'error'> & { error?: JsErrorInfo })[]
      topError: JsErrorInfo | null
    }
    runRes.value.dispose()

    if (parsed.topError) {
      topLevelError = {
        ...parsed.topError,
        ...locationOf(parsed.topError)
      }
    }

    for (const item of parsed.entries) {
      const errorWithLine = item.error
        ? { ...item.error, ...locationOf(item.error) }
        : undefined
      const passed = isProgram
        ? !errorWithLine && sameOutputText(item.actualText ?? '', item.expectedText)
        : item.passed
      rawEntries.push({
        ...item,
        passed,
        ...(errorWithLine ? { error: errorWithLine } : {})
      })
    }
  })

  if (topLevelError && rawEntries.length === 0) {
    return {
      result: { passed: false, cases: [], error: formatCaseError(topLevelError) },
      rawEntries,
      topLevelError,
      isProgram,
      hasGrow
    }
  }

  const cases: TestCaseResult[] = rawEntries.map((entry) => {
    const out: TestCaseResult = {
      name: entry.name,
      passed: entry.passed,
      expected: entry.expectedText
    }
    if (entry.output) out.output = true
    if (entry.error) out.error = formatCaseError(entry.error)
    else if (entry.actualText !== undefined) out.actual = entry.actualText
    return out
  })

  for (const v of violations) {
    if (v.rule === 'forbidden-shortcut') {
      cases.push({
        name: `Constraint: without ${v.detail}`,
        passed: false,
        output: true,
        expected: `Solve without ${v.detail}`,
        actual: `Used ${v.detail} on line ${v.line}${v.file ? ` of ${v.file}` : ''}`
      })
    } else {
      cases.push({
        name: `Constraint: recursive ${v.detail}`,
        passed: false,
        output: true,
        expected: `Call ${v.detail} recursively`,
        actual: `No recursive call inside ${v.detail}${v.file ? ` of ${v.file}` : ''}`
      })
    }
  }

  if (topLevelError) {
    return {
      result: { passed: false, cases, error: formatCaseError(topLevelError) },
      rawEntries,
      topLevelError,
      isProgram,
      hasGrow
    }
  }

  const passed = cases.length > 0 && cases.every((c) => c.passed)
  return {
    result: { passed, cases },
    rawEntries,
    isProgram,
    hasGrow
  }
}

/** line and file of an error that came out of the VM as plain data, so its stack is still text. */
function locationOf(info: JsErrorInfo): Pick<JsErrorInfo, 'line' | 'file'> {
  if (info.line !== undefined) return { line: info.line, ...(info.file ? { file: info.file } : {}) }
  const at = extractFirstUserLocation(info.stack)
  if (!at) return {}
  return { line: at.line, ...(at.file !== 'main.js' ? { file: at.file } : {}) }
}

export function runJsTestsSync(
  qjs: QuickJSWASMModule,
  code: string,
  testsCode: string,
  constraints?: ExerciseConstraints,
  timeoutMs = 5_000,
  files?: JsFiles
): TestRunResult {
  return runJsTestsInternal(qjs, code, testsCode, constraints, timeoutMs, files).result
}

/** Evaluates a single JS expression against solution/user code using the canonical value formatter. */
export function evalJsExpression(
  qjs: QuickJSWASMModule,
  code: string,
  expression: string,
  timeoutMs = 3_000
): string {
  return withQuickJSContext(qjs, { timeoutMs }, (ctx) => {
    const wrapped = `"use strict";${code}\n;(${VALUE_HELPERS_SCRIPT}).formatValue(${expression})`
    const res = ctx.evalCode(wrapped, 'main.js', { type: 'global' })
    if (res.error) {
      const info = readJsError(ctx, res.error)
      res.error.dispose()
      throw new Error(formatJsErrorMessage(info))
    }
    const text = ctx.getString(res.value)
    res.value.dispose()
    return text
  })
}
