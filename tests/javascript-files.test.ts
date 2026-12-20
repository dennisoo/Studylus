import { beforeAll, describe, expect, it } from 'vitest'
import { analyzeJsCode } from '../src/languages/javascript/coach'
import { addJsLintFindings, lintJavaScript } from '../src/languages/javascript/lint'
import { loadQuickJSModule, runJsProgramSync } from '../src/languages/javascript/quickjs'
import { runJsTestsInternal } from '../src/languages/javascript/test_runner'
import { recordJsTrace } from '../src/languages/javascript/trace'

type Qjs = Awaited<ReturnType<typeof loadQuickJSModule>>
let qjs: Qjs
beforeAll(async () => {
  qjs = await loadQuickJSModule()
})

const ORDERS = 'export function total(orders) {\n  return orders.reduce((sum, o) => sum + o.price, 0)\n}\n'
const JSON_FILE = '[{"price": 2}, {"price": 3}]'
const MAIN = 'import { total } from "./orders.js"\nimport data from "./orders.json" with { type: "json" }\nexport function sumAll() {\n  return total(data)\n}\nconsole.log(sumAll())\n'
const FILES = { 'orders.js': ORDERS, 'orders.json': JSON_FILE }
const TESTS = 'function run(mod, test) {\n  test("sum", () => mod.sumAll(), 5)\n}\n'

const output = (code: string, files?: Record<string, string>) => {
  let out = ''
  const { error } = runJsProgramSync(qjs, code, { onOutput: (t) => (out += t) }, files)
  return { out, error }
}

describe('JavaScript modules between the files of an exercise', () => {
  it('runs main.js with imports of a js file and a json file', () => {
    expect(output(MAIN, FILES)).toEqual({ out: '5\n', error: undefined })
  })

  it('names the file and line of an error in an extra file', () => {
    const files = { 'orders.js': 'export function total() {\n  return nope.x\n}\n' }
    const { error } = output('import { total } from "./orders.js"\ntotal()\n', files)
    expect(error).toMatchObject({ name: 'ReferenceError', file: 'orders.js', line: 2 })
  })

  it('names the file of a syntax error in an extra file', () => {
    const { error } = output('import "./orders.js"\n', { 'orders.js': 'let = ;' })
    expect(error?.file).toBe('orders.js')
  })

  it('only resolves the given files', () => {
    for (const name of ['./nope.js', '../orders.js', 'node:fs', 'https://x.org/a.js', './main.js']) {
      expect(output(`import "${name}"\n`, FILES).error?.message).toContain('Cannot find module')
    }
  })

  it('needs the json import attribute like Node', () => {
    const { error } = output('import data from "./orders.json"\nconsole.log(data)\n', FILES)
    expect(error?.message).toContain('with { type: "json" }')
  })

  it('reports a broken json file', () => {
    const { error } = output('import d from "./a.json" with { type: "json" }\n', { 'a.json': '{' })
    expect(error?.name).toBe('SyntaxError')
  })

  it('does not change a script without files', () => {
    expect(output('var x = 1\nconsole.log(typeof x, this === undefined)\n').out).toBe('number false\n')
    expect(output('import "./orders.js"\n').error?.name).toBe('SyntaxError')
  })

  it('runs the tests against what main.js exports', () => {
    expect(runJsTestsInternal(qjs, MAIN, TESTS, undefined, 5_000, FILES).result.passed).toBe(true)
    const hidden = MAIN.replace('export function', 'function')
    const result = runJsTestsInternal(qjs, hidden, TESTS, undefined, 5_000, FILES).result
    expect(result.passed).toBe(false)
    expect(result.cases[0]?.error).toBe("Function 'sumAll' not found")
  })

  it('reports an error from an extra file with its name in a test', () => {
    const files = { ...FILES, 'orders.js': ORDERS.replace('o.price', 'o.price.x.y') }
    const result = runJsTestsInternal(qjs, MAIN, TESTS, undefined, 5_000, files).result
    expect(result.error ?? result.cases[0]?.error).toContain('(orders.js, line 2)')
  })

  it('runs program tests with files', () => {
    const tests = 'function runProgram(program, test) {\n  test("out", () => program(), "5\\n")\n}\n'
    expect(runJsTestsInternal(qjs, MAIN, tests, undefined, 5_000, FILES).result.passed).toBe(true)
  })

  it('applies forbidden calls to the extra files too', () => {
    const files = { ...FILES, 'orders.js': ORDERS.replace('orders.reduce', 'orders.filter') }
    const constraints = { forbiddenMethods: ['filter'] }
    const result = runJsTestsInternal(qjs, MAIN, TESTS, constraints, 5_000, files).result
    expect(result.cases.at(-1)?.actual).toBe('Used .filter() on line 2 of orders.js')
    const exercise = { testsCode: TESTS, solutionCode: MAIN, commonMistakes: [], idioms: [], constraints }
    expect(analyzeJsCode(qjs, MAIN, exercise, files)).toEqual([
      { rule: 'forbidden-shortcut', mark: '?', line: 2, file: 'orders.js', detail: '.filter()' }
    ])
    // A read-only file is not the learner's code: the coach leaves it alone.
    expect(analyzeJsCode(qjs, MAIN, exercise, files, [])).toEqual([])
    expect(analyzeJsCode(qjs, MAIN, exercise, files, ['orders.js'])).toHaveLength(1)
    // The tests agree with the coach about read-only files.
    const readOnlyRun = runJsTestsInternal(qjs, MAIN, TESTS, constraints, 5_000, files, []).result
    expect(readOnlyRun.cases.some((c) => c.name.startsWith("Constraint"))).toBe(false)
  })

  it('finds an exported function for requireRecursion', () => {
    const loop = 'export const fact = (n) => {\n  let r = 1\n  for (let i = 2; i <= n; i++) r *= i\n  return r\n}\n'
    const tests = 'function run(mod, test) {\n  test("fact", () => mod.fact(4), 24)\n}\n'
    const result = runJsTestsInternal(qjs, loop, tests, { requireRecursion: 'fact' }, 5_000, { 'x.js': '' }).result
    expect(result.cases.at(-1)?.actual).toBe('No recursive call inside fact')
    const recursive = 'export function fact(n) {\n  return n <= 1 ? 1 : n * fact(n - 1)\n}\n'
    expect(runJsTestsInternal(qjs, recursive, tests, { requireRecursion: 'fact' }, 5_000, { 'x.js': '' }).result.passed).toBe(true)
  })

  it('gives coach findings in an extra file their file', () => {
    const exercise = { testsCode: TESTS, solutionCode: MAIN, commonMistakes: [], idioms: [] }
    const broken = { ...FILES, 'orders.js': 'export function total( {' }
    expect(analyzeJsCode(qjs, MAIN, exercise, broken)[0]).toMatchObject({ rule: 'syntax-error', file: 'orders.js' })
    const crashing = { ...FILES, 'orders.js': ORDERS.replace('o.price', 'o.price.x.y') }
    expect(analyzeJsCode(qjs, MAIN, exercise, crashing)[0]).toMatchObject({ rule: 'runtime-error', file: 'orders.js', line: 2 })
    expect(analyzeJsCode(qjs, MAIN, exercise, FILES)).toEqual([])
  })

  it('lints modules without false alarms and marks the file', async () => {
    expect(await lintJavaScript(ORDERS, 'orders.js', { 'main.js': MAIN })).toEqual([])
    expect(await lintJavaScript(MAIN, 'main.js', FILES)).toEqual([])
    expect(await lintJavaScript('{"a": 1}', 'orders.json', FILES)).toEqual([])
    const issues = await lintJavaScript('import { a } from "./x.js"\nexport const b = a + missing\n', 'orders.js', {})
    expect(issues.map((i) => i.message)).toEqual(["'missing' is not defined."])
    const withVar = { ...FILES, 'orders.js': 'export const a = 1\nvar b = 2\nexport { b }\n' }
    const found = await addJsLintFindings(MAIN, true, [], withVar)
    expect(found).toEqual([{ rule: 'js-var', mark: '?!', line: 2, file: 'orders.js', detail: expect.any(String) }])
    expect(await addJsLintFindings(MAIN, true, [], withVar, [])).toEqual([])
  })

  it('traces main.js and the extra files with their file names', () => {
    const trace = recordJsTrace(qjs, MAIN, TESTS, 'sum', 5_000, FILES)
    expect(trace.error).toBeUndefined()
    const inOrders = trace.steps.filter((s) => s.file === 'orders.js')
    expect(inOrders.length).toBeGreaterThan(0)
    expect(trace.steps.some((s) => s.file === undefined && s.stack.some((f) => f.name === 'sumAll'))).toBe(true)
    expect(inOrders[0]!.stack.at(-1)).toMatchObject({ name: 'total', file: 'orders.js' })
    const program = recordJsTrace(qjs, MAIN, TESTS, null, 5_000, FILES)
    expect(program.error).toBeUndefined()
    expect(program.steps.at(-1)).toMatchObject({ event: 'end', output: '5\n' })
  })

  it('leaves the trace of one file unchanged', () => {
    const trace = recordJsTrace(qjs, 'function f(a) { return a + 1 }\nconsole.log(f(1))\n', '', null)
    expect(trace.steps.some((s) => 'file' in s || s.stack.some((f) => 'file' in f))).toBe(false)
  })
})
