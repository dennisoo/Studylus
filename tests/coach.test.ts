import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { initSync, PositionEncoding, Workspace } from '@astral-sh/ruff-wasm-web'
import { loadPyodide, type PyodideInterface } from 'pyodide'
import type { QuickJSWASMModule } from 'quickjs-emscripten-core'
import { beforeAll, describe, expect, test } from 'vitest'
import { PYODIDE_CACHE_DIR } from '../scripts/pyodide-packages.mjs'
import { EXERCISES, resolveCoachText } from '../src/content/exercises'
import { analyzeJsCode, findJsEndlessLoop } from '../src/languages/javascript/coach'
import { addJsLintFindings, JS_LINT_RULES, lintJavaScript } from '../src/languages/javascript/lint'
import { loadQuickJSModule } from '../src/languages/javascript/quickjs'
import { recordJsTrace } from '../src/languages/javascript/trace'
import { checkLean, lintIssues } from '../src/languages/lean/check'
import { RUFF_RULES, RUFF_SETTINGS } from '../src/languages/python/lint'
import { runLean } from '../src/main/lean'
import { type CoachFinding, isProblem } from '../src/shared/coach'
import type { Exercise } from '../src/shared/exercise'
import type { Trace, TraceStep } from '../src/shared/trace'
import { runLeanCached } from './lean-cache'

const python = (name: string) => readFileSync(join(process.cwd(), 'src/languages/python', name), 'utf8')
const exercise = (id: string) => EXERCISES.find((ex) => ex.id === `python/lists/${id}`)!
const sum = exercise('02-sum')
const product = exercise('02b-product')
const count = exercise('02c-count-positive')
const jsSum = EXERCISES.find((ex) => ex.id === 'javascript/syntax-control-flow/05-fix-off-by-one')!

let pyodide: PyodideInterface
let ruff: Workspace
let quickjs: QuickJSWASMModule
const loadedPackages = new Set<string>()

async function ensurePackages(packages?: readonly string[]): Promise<void> {
  const missing = (packages ?? []).filter((pkg) => !loadedPackages.has(pkg))
  if (missing.length === 0) return
  await pyodide.loadPackage(missing)
  for (const pkg of missing) loadedPackages.add(pkg)
}

beforeAll(async () => {
  pyodide = await loadPyodide({
    packageCacheDir: join(process.cwd(), PYODIDE_CACHE_DIR),
    stdout: () => {},
    stderr: () => {}
  })
  for (const script of ['extra_files.py', 'run_tests.py', 'coach.py', 'find_endless_loop.py', 'trace.py']) {
    pyodide.runPython(python(script))
  }
  initSync({ module: readFileSync('node_modules/@astral-sh/ruff-wasm-web/ruff_wasm_bg.wasm') })
  ruff = new Workspace(RUFF_SETTINGS, PositionEncoding.Utf16)
  quickjs = await loadQuickJSModule()
})

/** files: the extra files of the learner. Default: those of the model solution, as when mistakes and alternatives run. */
function review(ex: Exercise, code: string, files: Record<string, string> = ex.solutionFiles): CoachFinding[] {
  if (ex.language === 'javascript') {
    return analyzeJsCode(quickjs, code, ex)
  }
  const editable = ex.extraFiles.filter((file) => !file.readOnly).map((file) => file.name)
  pyodide.globals.get('set_extra_files')(JSON.stringify({ files, editable, solution: ex.solutionFiles }))
  pyodide.FS.writeFile('main.py', code)
  pyodide.FS.writeFile('tests.py', ex.testsCode)
  pyodide.FS.writeFile('solution.py', ex.solutionCode)
  pyodide.FS.writeFile('coach.json', JSON.stringify({ mistakes: ex.commonMistakes, idioms: ex.idioms }))
  pyodide.FS.writeFile('constraints.json', JSON.stringify(ex.constraints ?? {}))
  return JSON.parse(pyodide.runPython('json.dumps(coach())'))
}

const marks = (ex: Exercise, code: string) =>
  review(ex, code).map(({ mark, rule, line }) => `${mark} ${rule} ${line}`)

const loop = (name: string, start: string, body: string, end = 'return total') =>
  `def ${name}(numbers):\n    ${start}\n    for number in numbers:\n        ${body}\n    ${end}\n`

// A run with Plausible takes several seconds, and the very first one compiles the package.
const LEAN_TEST_MS = 180_000
// Lean runs as its own process, so its tests can run side by side.
const optionsFor = (ex: Exercise) => (ex.language === 'lean' ? { timeout: LEAN_TEST_MS, concurrent: true } : {})
beforeAll(() => runLean('import Plausible\n', 60_000), 300_000)

describe('correct code is never criticized', () => {
  for (const ex of EXERCISES) {
    test(ex.id, optionsFor(ex), async () => {
      if (ex.language === 'python') await ensurePackages(ex.packages)
      for (const code of [ex.solutionCode, ...ex.alternatives]) {
        if (ex.language === 'lean') {
          expect((await checkLean(code, ex, runLeanCached, undefined, ex.solutionFiles)).findings, code).toEqual([])
          expect(lintIssues(code, await runLeanCached(code, 30_000, undefined, ex.solutionFiles)), code).toEqual([])
          continue
        }
        const findings = review(ex, code)
        expect(findings.filter((f) => f.mark !== '!' && f.mark !== '!!'), code).toEqual([])
        if (ex.language === 'javascript') {
          expect(await lintJavaScript(code), code).toEqual([])
        } else {
          expect(ruff.check(code), code).toEqual([])
          for (const [name, text] of Object.entries(ex.solutionFiles)) {
            if (name.endsWith('.py')) expect(ruff.check(text), name).toEqual([])
          }
        }
      }
      expect(ex.alternatives.length).toBeGreaterThanOrEqual(2)
    })
  }

  test('the index may be needed for more than reading the item', () => {
    const code = 'def sum_list(numbers):\n    total = 0\n    for i in range(len(numbers)):\n        total += numbers[i] + i - i\n    return total\n'
    expect(marks(sum, code)).toEqual([])
  })
})

describe('typical mistakes of the exercises', () => {
  for (const ex of EXERCISES) {
    for (const mistake of ex.commonMistakes) {
      test(`${ex.id}: ${mistake.label}`, optionsFor(ex), async () => {
        if (ex.language === 'python') await ensurePackages(ex.packages)
        // What Lean itself says about the same code may stand next to the known mistake.
        const alsoFine = ['counter-example', 'unused-variable'].filter((rule) => rule !== mistake.rule)
        const findings =
          ex.language === 'lean'
            ? (await checkLean(mistake.code, ex, runLeanCached, undefined, ex.solutionFiles)).findings.filter((f) => !alsoFine.includes(f.rule))
            : review(ex, mistake.code)
        expect(findings.map((f) => f.rule)).toEqual([mistake.rule])
        expect(isProblem(findings[0]!)).toBe(true)
        expect(resolveCoachText(ex, findings[0]!, 'en').hints).toHaveLength(3)
      })
    }
  }
})

describe('coach rules', () => {
  test('point to the right line', () => {
    expect(marks(sum, 'def sum_list(numbers)\n    return 0\n')).toEqual(['? syntax-error 1'])
    expect(marks(sum, 'x = 1\nreturn x\n')).toEqual(['? syntax-error 2'])
    expect(marks(sum, 'def total(numbers):\n    return sum(numbers)\n')).toEqual(['? function-missing 1'])
    expect(marks(sum, sum.starterCode)).toEqual(['? empty-function 1'])
    expect(marks(sum, loop('sum_list', 'total = 0', 'total += number', 'total'))).toEqual(['? missing-return 1'])
    expect(marks(sum, loop('sum_list', 'total = 0', 'total += number', 'print(total)'))).toEqual(['? print-instead-of-return 5'])
    expect(marks(sum, loop('sum_list', 'total = numbers[0]', 'total += number'))).toEqual(['? item-of-empty-list 2'])
    expect(marks(sum, loop('sum_list', 'total = ""', 'total += number'))).toEqual(['? runtime-error 4'])
    expect(marks(sum, loop('sum_list', 'total = 1', 'total += number'))).toEqual(['? wrong-start 2'])
    expect(marks(product, loop('product', 'total = 0', 'total *= number'))).toEqual(['? wrong-start 2'])
    expect(marks(count, loop('count_positive', 'total = 0', 'total += number >= 0'))).toEqual(['? wrong-boundary 4'])
    const range = (args: string) => `def sum_list(numbers):\n    total = 0\n    for i in range(${args}):\n        total += numbers[i]\n    return total\n`
    expect(marks(sum, range('len(numbers) - 1'))).toEqual(['? range-skips-item 3'])
    expect(marks(sum, range('1, len(numbers)'))).toEqual(['? range-skips-item 3'])
    expect(marks(sum, range('len(numbers)'))).toEqual(['?! index-loop 3'])
  })

  test('recognize a described mistake with other names, comments and line breaks', () => {
    const code = '# my try\n\ndef count_positive(values):\n    # look at all\n    for v in values:\n\n        if v > 0:\n            return v\n    return 0\n'
    const [finding] = review(count, code)
    expect(finding).toMatchObject({ rule: 'known-mistake', line: 8 })
    expect(resolveCoachText(count, finding!, 'en').what).toContain('first positive number itself')
  })

  test('stay silent when no rule explains the failure', () => {
    expect(marks(sum, loop('sum_list', 'total = 0', 'total -= number'))).toEqual([])
    expect(marks(sum, 'def sum_list(numbers):\n    return 8\n')).toEqual([])
    // Changes the input list: correct sum, but no rule covers it.
    expect(marks(sum, 'def sum_list(numbers):\n    total = 0\n    while numbers:\n        total += numbers.pop()\n    return total\n')).toEqual([])
  })

  test('compare how the number of steps grows', () => {
    const code = 'def sum_list(numbers):\n    total = 0\n    for number in numbers:\n        for other in numbers:\n            pass\n        total += number\n    return total\n'
    expect(marks(sum, code)).toEqual(['?! too-many-steps 4'])
  })

  test('notice correct but slow searching and sorting in both languages', () => {
    const slow = {
      'sorting-searching/03-binary-search':
        'def find_position(numbers, wanted):\n    for position, number in enumerate(numbers):\n        if number == wanted:\n            return position\n    return None\n',
      'sorting-searching-javascript/03-binary-search':
        'function findPosition(numbers, wanted) {\n  for (const [position, number] of numbers.entries()) {\n    if (number === wanted) {\n      return position;\n    }\n  }\n  return -1;\n}\n',
      'sorting-searching/07-exam-merge-sort':
        'def merge_sort(numbers):\n    result = list(numbers)\n    for end in range(len(result) - 1, 0, -1):\n        for i in range(end):\n            if result[i] > result[i + 1]:\n                result[i], result[i + 1] = result[i + 1], result[i]\n    return result\n',
      'sorting-searching-javascript/07-exam-merge-sort':
        'function mergeSort(numbers) {\n  const result = [...numbers];\n  for (let end = result.length - 1; end > 0; end--) {\n    for (let i = 0; i < end; i++) {\n      if (result[i] > result[i + 1]) {\n        [result[i], result[i + 1]] = [result[i + 1], result[i]];\n      }\n    }\n  }\n  return result;\n}\n'
    }
    for (const [id, code] of Object.entries(slow)) {
      const ex = EXERCISES.find((item) => item.id === `intermediate/${id}`)!
      expect(review(ex, code).map((finding) => finding.rule), id).toEqual(['too-many-steps'])
    }
  })

  test('notice recursion without a memo in both languages, although it would never finish', () => {
    const slow = {
      'dynamic-programming/03-count-ways':
        'def count_ways(n):\n    if n < 0:\n        return 0\n    if n == 0:\n        return 1\n    return count_ways(n - 1) + count_ways(n - 2) + count_ways(n - 3)\n',
      'dynamic-programming-javascript/03-count-ways':
        'function countWays(n) {\n  if (n < 0) {\n    return 0;\n  }\n  if (n === 0) {\n    return 1;\n  }\n  return countWays(n - 1) + countWays(n - 2) + countWays(n - 3);\n}\n'
    }
    for (const [id, code] of Object.entries(slow)) {
      const ex = EXERCISES.find((item) => item.id === `intermediate/${id}`)!
      expect(review(ex, code).map((finding) => finding.rule), id).toEqual(['too-many-steps'])
    }
  })

  test('keep the other remarks when only the longer input of the growth check fails', () => {
    const ex = EXERCISES.find((item) => item.id === 'intermediate/dynamic-programming/03-count-ways')!
    const code = 'def count_ways(n):\n    ways = [1, 1, 2] + [0] * 17\n    for step in range(3, n + 1):\n        ways[step] = ways[step - 1] + ways[step - 2] + ways[step - 3]\n    return ways[n]\n'
    expect(review(ex, code)).toEqual([])
  })

  test('praise only what fits', () => {
    expect(marks(sum, sum.solutionCode)).toEqual(['! direct-loop 3'])
    expect(marks(sum, sum.alternatives[0]!)).toEqual(['!! uses-library 2'])
  })

  function endless(code: string): string[] {
    pyodide.FS.writeFile('main.py', code)
    // One case only: in the app the page ends the worker after the report, here the next case would run.
    pyodide.FS.writeFile('tests.py', 'def run(mod, case):\n    case("x", lambda: mod.sum_list([1, 2]), 3)\n')
    const reports: string[] = []
    pyodide.globals.get('find_endless_loop')((json: string) => reports.push(json))
    return (JSON.parse(reports[0]!) as CoachFinding[]).map(({ mark, rule, line }) => `${mark} ${rule} ${line}`)
  }

  test('find the loop that never ends', () => {
    expect(endless('def sum_list(numbers):\n    while True: pass\n')).toEqual(['?? endless-loop 2'])
    expect(endless('while True:\n    pass\n')).toEqual(['?? endless-loop 1'])
    const nested = 'def sum_list(numbers):\n    i = 0\n    while i < 9:\n        for n in numbers:\n            help_me()\n'
    expect(endless(`def help_me():\n    for x in range(3):\n        pass\n\n${nested}`)).toEqual(['?? endless-loop 7'])
    const inner = 'def sum_list(numbers):\n    for n in [1, 2]:\n        while n:\n            pass\n'
    expect(endless(inner)).toEqual(['?? endless-loop 3'])
    expect(endless(sum.solutionCode)).toEqual([])
  })

  test('supports program exercises and beginner repair rules safely', () => {
    const addProgram: Exercise = {
      ...sum,
      id: 'test/add',
      form: 'program',
      solutionCode: 'a = int(input())\nb = int(input())\nprint(a + b)\n',
      testsCode: 'def run_program(program, case):\n    case("2 and 3", lambda: program("2", "3"), "5\\n")\n    case("-1 and 4", lambda: program("-1", "4"), "3\\n")\n',
      commonMistakes: [],
      idioms: []
    }
    expect(review(addProgram, 'a = int(input())\nb = int(input())\na + b\n').map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual([
      '? no-print 1'
    ])
    expect(review(addProgram, 'a = input("First: ")\nb = input("Second: ")\nprint(a + b)\n').map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual([
      '? input-not-converted 1'
    ])
    expect(review(addProgram, 'a = int(input())\nb = input()\nprint(a + b)\n').map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual([
      '? input-not-converted 2'
    ])
    expect(review(addProgram, addProgram.solutionCode)).toEqual([])

    const labelProgram: Exercise = {
      ...sum,
      id: 'test/label',
      form: 'program',
      solutionCode: 'n = int(input())\nprint("Total: " + str(n))\n',
      testsCode: 'def run_program(program, case):\n    case("5", lambda: program("5"), "Total: 5\\n")\n',
      commonMistakes: [],
      idioms: []
    }
    expect(review(labelProgram, 'n = int(input())\nprint("Total: " + n)\n').map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual([
      '? str-plus-number 2'
    ])

    const rangeProgram: Exercise = {
      ...sum,
      id: 'test/range',
      form: 'program',
      solutionCode: 'n = int(input())\nfor x in range(2, n + 1, 2):\n    print(x)\n',
      testsCode: 'def run_program(program, case):\n    case("6", lambda: program("6"), "2\\n4\\n6\\n")\n    case("5", lambda: program("5"), "2\\n4\\n")\n',
      commonMistakes: [],
      idioms: []
    }
    expect(review(rangeProgram, 'n = int(input())\nfor x in range(2, n, 2):\n    print(x)\n').map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual([
      '? range-stop-excluded 2'
    ])

    const countDownProgram: Exercise = {
      ...sum,
      id: 'test/countdown',
      form: 'program',
      solutionCode: 'n = int(input())\nfor x in range(n, 0, -1):\n    print(x)\n',
      testsCode: 'def run_program(program, case):\n    case("2", lambda: program("2"), "2\\n1\\n")\n',
      commonMistakes: [],
      idioms: []
    }
    // Negative-step range should not suggest range-stop-excluded when something else is wrong.
    expect(review(countDownProgram, 'n = int(input())\nfor x in range(n, 0, -1):\n    print(x + 1)\n')).toEqual([])

    const sumToNProgram: Exercise = {
      ...sum,
      id: 'test/sum-to-n',
      form: 'program',
      solutionCode: 'n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)\n',
      testsCode: 'def run_program(program, case):\n    case("4", lambda: program("4"), "10\\n")\n',
      commonMistakes: [],
      idioms: []
    }
    expect(review(sumToNProgram, 'n = int(input())\nfor i in range(1, n + 1):\n    total = 0\n    total += i\nprint(total)\n').map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual([
      '? reset-in-loop 3'
    ])
    expect(review(sumToNProgram, 'n = int(input())\ntotal = 0\nfor i in range(1, n):\n    total += i\nprint(total)\n').map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual([
      '? range-stop-excluded 3'
    ])

    // Flipping a comparison in _repairs can trigger an infinite loop; _all_pass must abort safely.
    const safeLoopProgram: Exercise = {
      ...sum,
      id: 'test/loop-guard',
      form: 'program',
      solutionCode: 'i = 0\nwhile i < 2:\n    i += 1\nprint(i)\n',
      testsCode: 'def run_program(program, case):\n    case("run", lambda: program(), "2\\n")\n',
      commonMistakes: [],
      idioms: []
    }
    const start = Date.now()
    expect(review(safeLoopProgram, 'i = 0\nwhile i != 2:\n    i += 2\nprint(0)\n')).toEqual([])
    // Flipping < to <= on `while i < 0:` would loop forever if unguarded; ensure it stays fast and silent.
    expect(review(safeLoopProgram, 'i = 0\nwhile i < 0:\n    i -= 1\nprint(0)\n')).toEqual([])
    expect(Date.now() - start).toBeLessThan(3000)
  })

  test('detects forbidden shortcuts, missing recursion, and missing base case', () => {
    const reverseCard = EXERCISES.find((ex) => ex.id === 'python/cards/29-reverse-manual')!
    expect(marks(reverseCard, 'def reverse_list(items):\n    return items[::-1]\n')).toEqual([
      '? forbidden-shortcut 2'
    ])
    expect(marks(reverseCard, 'def reverse_list(items):\n    return list(reversed(items))\n')).toEqual([
      '? forbidden-shortcut 2'
    ])
    expect(marks(reverseCard, 'def reverse_list(items):\n    copy = items.copy()\n    copy.reverse()\n    return copy\n')).toEqual([
      '? forbidden-shortcut 3'
    ])
    expect(marks(reverseCard, reverseCard.solutionCode)).toEqual([])

    const factorialEx = EXERCISES.find((ex) => ex.id === 'intermediate/recursion/03-factorial')!
    expect(
      marks(
        factorialEx,
        'def factorial(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n'
      )
    ).toEqual(['? recursion-required 1'])
    expect(marks(factorialEx, 'def factorial(n):\n    return n * factorial(n - 1)\n')).toEqual([
      '?? missing-base-case 2'
    ])
    expect(marks(factorialEx, factorialEx.solutionCode)).toEqual([])
  })

  test('compares NumPy arrays safely in run_tests and avoids list-equality crash in coach on IndexError', async () => {
    await ensurePackages(['numpy'])
    const arrayEx: Exercise = {
      ...sum,
      id: 'test/numpy-eq',
      solutionCode: 'import numpy as np\n\ndef f():\n    return np.array([1, 2])\n',
      testsCode: 'import numpy as np\n\ndef run(mod, case):\n    case("f()", lambda: mod.f(), np.array([1, 2]))\n',
      commonMistakes: [],
      idioms: []
    }
    pyodide.FS.writeFile('main.py', arrayEx.solutionCode)
    pyodide.FS.writeFile('tests.py', arrayEx.testsCode)
    pyodide.FS.writeFile('constraints.json', '{}')
    const passRes = JSON.parse(String(pyodide.runPython('run_tests()'))) as { passed: boolean }
    expect(passRes.passed).toBe(true)

    pyodide.FS.writeFile('main.py', 'import numpy as np\n\ndef f():\n    return np.array([1, 9])\n')
    const mismatchRes = JSON.parse(String(pyodide.runPython('run_tests()'))) as { passed: boolean }
    expect(mismatchRes.passed).toBe(false)

    // Indexing an ndarray out of bounds raises IndexError; coach must report runtime-error cleanly.
    const indexErrFindings = review(
      arrayEx,
      'import numpy as np\n\ndef f():\n    arr = np.array([1, 2])\n    return int(arr[5])\n'
    )
    expect(indexErrFindings).toMatchObject([{ rule: 'runtime-error', line: 5 }])
  })
})

test('every built-in coach rule has an explanation', () => {
  for (const rule of [
    'no-print',
    'input-not-converted',
    'str-plus-number',
    'range-stop-excluded',
    'reset-in-loop',
    'forbidden-shortcut',
    'recursion-required',
    'missing-base-case'
  ]) {
    expect(resolveCoachText(sum, { rule, mark: '?', line: 1, detail: 'int()' }, 'en').hints).toHaveLength(3)
  }
})

test('every Ruff rule has an explanation', () => {
  for (const rule of RUFF_RULES) {
    expect(resolveCoachText(sum, { rule, mark: '?!', line: 1, detail: 'x' }, 'en').hints).toHaveLength(3)
  }
})

describe('step recording', () => {
  function trace(code: string, target?: string): Trace {
    pyodide.FS.writeFile('main.py', code)
    pyodide.FS.writeFile('tests.py', sum.testsCode)
    const reports: string[] = []
    pyodide.globals.get('record')((json: string) => reports.push(json), target)
    expect(reports).toHaveLength(1)
    return JSON.parse(reports[0]!)
  }
  const variables = (step: TraceStep, frame = 0) => Object.fromEntries(step.stack[frame]!.variables)

  test('shows lines, variables and the returned value of a test case', () => {
    const { steps, truncated, error } = trace(sum.solutionCode, 'sum_list([3, 7, -2])')
    expect([truncated, error]).toEqual([false, undefined])
    expect(steps.map((s) => s.line)).toEqual([2, 3, 4, 3, 4, 3, 4, 3, 5, 5])
    expect(variables(steps[3]!)).toMatchObject({ total: { text: '3' }, number: { text: '3' } })
    expect(steps[0]!.objects).toMatchObject([{ type: 'list', items: [{ text: '3' }, { text: '7' }, { text: '-2' }] }])
    expect(steps.at(-1)).toMatchObject({ event: 'return', returned: { text: '8' } })
  })

  test('steps through a test case when the code defines a dataclass', () => {
    pyodide.runPython('import sys; sys.modules.pop("main", None)')
    const code = 'from dataclasses import dataclass\n\n\n@dataclass\nclass Box:\n    inner: "Box | None" = None\n\n\n'
    const { steps, error } = trace(code + sum.solutionCode, 'sum_list([3, 7, -2])')
    expect(error).toBeUndefined()
    expect(steps.at(-1)).toMatchObject({ event: 'return', returned: { text: '8' } })
    const whole = trace(code + 'box = Box(Box())\n').steps
    expect(whole.flatMap((s) => s.stack.map((f) => f.name))).not.toContain('__annotate__')
    expect(whole.at(-1)!.objects.filter((o) => o.type === 'Box')).toHaveLength(2)
  })

  test('shows that two names refer to the same list', () => {
    const { steps } = trace('a = [1]\nb = a\nb.append(2)\nprint(a)\n')
    const last = steps.at(-1)!
    expect(last).toMatchObject({ event: 'end', output: '[1, 2]\n' })
    expect(variables(last).a).toEqual(variables(last).b)
    expect(last.objects).toHaveLength(1)
  })

  test('shows every call of a recursion', () => {
    const { steps } = trace('def f(n):\n    if n == 0:\n        return 0\n    return f(n - 1)\nf(2)\n')
    const deepest = steps.find((s) => s.stack.length === 4)!
    expect(deepest.stack.map((f) => f.name)).toEqual(['<module>', 'f', 'f', 'f'])
    expect(deepest.stack.map((f) => f.line)).toEqual([5, 4, 4, 2])
    expect(steps.filter((s) => s.event === 'return')).toHaveLength(3)
  })

  test('does not claim a return when an error leaves the function', () => {
    const { steps, error } = trace('def f():\n    return 1 / 0\nf()\n')
    expect(error).toBe('ZeroDivisionError: division by zero')
    expect(steps.every((s) => s.event === 'line')).toBe(true)
    const caught = trace('def f():\n    try:\n        1 / 0\n    except ZeroDivisionError:\n        return 5\nf()\n')
    expect(caught.steps.find((s) => s.event === 'return')?.returned).toEqual({ text: '5' })
  })

  test('handles cycles, long values, objects and generators', () => {
    const { steps, error } = trace(
      'class P:\n    def __init__(self):\n        self.x = 1\n    def __repr__(self):\n        raise ValueError\n' +
        'a = []\na.append(a)\np = P()\nbig = 10 ** 9999\nmany = list(range(100))\nd = {"k": a}\n' +
        'def g():\n    yield 1\nl = list(g())\n'
    )
    expect(error).toBeUndefined()
    const last = steps.at(-1)!
    const byType = (type: string) => last.objects.find((o) => o.type === type)!
    expect(byType('P').attributes).toEqual([['x', { text: '1' }]])
    expect(byType('dict').pairs![0]![0]).toEqual({ text: "'k'" })
    expect(last.objects.find((o) => o.more)).toMatchObject({ more: 70 })
    expect(steps.some((s) => s.event === 'return' && s.stack.at(-1)!.name === 'g')).toBe(false)
  })

  test('stops recording endless code', () => {
    const { steps, truncated } = trace('while True:\n    pass\n')
    expect(truncated).toBe(true)
    expect(steps).toHaveLength(1000)
  })

  test('explains that input() does not work here', () => {
    expect(trace('name = input()\n').error).toContain('input() does not work in the step view')
    expect(trace('if True\n').error).toContain('SyntaxError')
  })

  test('records program test cases with typed input()', () => {
    pyodide.FS.writeFile('main.py', 'name = input("Name: ")\nprint("Hi " + name)\n')
    pyodide.FS.writeFile('tests.py', 'def run_program(program, case):\n    case("Ada", lambda: program("Ada"), "Hi Ada\\n")\n')
    const reports: string[] = []
    pyodide.globals.get('record')((json: string) => reports.push(json), 'Ada')
    expect(reports).toHaveLength(1)
    const result = JSON.parse(reports[0]!) as Trace
    expect(result.error).toBeUndefined()
    expect(result.steps.length).toBeGreaterThanOrEqual(2)
    expect(result.steps.at(-1)).toMatchObject({ event: 'end', output: 'Name: Ada\nHi Ada\n' })
  })

  test('shows a generator by name and not as an empty object', () => {
    const { steps } = trace('def count():\n    yield 1\n\n\nnumbers = count()\n')
    expect(variables(steps.at(-1)!).numbers!.text).toBe('generator count')
  })

  test('records deque, PurePosixPath, NumPy arrays, and pandas DataFrames/Series cleanly', async () => {
    await ensurePackages(['pandas'])
    const { steps, error } = trace(
      [
        'from collections import deque',
        'from pathlib import PurePosixPath',
        'import numpy as np',
        'import pandas as pd',
        'q = deque(["a", "b"], maxlen=2)',
        'p = PurePosixPath("v1.0/out.csv")',
        'arr = np.array([10, 20])',
        'mat = np.array([[1, 2], [3, 4]])',
        's = pd.Series([5, 6], index=["x", "y"])',
        'df = pd.DataFrame({"col": [1, 2]})'
      ].join('\n') + '\n'
    )
    expect(error).toBeUndefined()
    const last = steps.at(-1)!
    const vars = variables(last)
    expect(vars.p!.text).toContain('PurePosixPath')
    expect(last.objects.find((o) => o.type === 'deque')?.items).toHaveLength(2)
    expect(last.objects.find((o) => o.type === 'ndarray (2,)')?.items).toHaveLength(2)
    expect(last.objects.find((o) => o.type === 'ndarray (2, 2)')?.items).toHaveLength(2)
    expect(last.objects.find((o) => o.type === 'Series (2)')?.pairs).toHaveLength(2)
    expect(last.objects.find((o) => o.type === 'DataFrame (2, 1)')?.pairs).toHaveLength(1)
  })
})

describe('javascript coach, linter, endless loop, and step recording', () => {
  const jsMarks = (ex: Exercise, code: string) =>
    analyzeJsCode(quickjs, code, ex).map(({ mark, rule, line }) => `${mark} ${rule} ${line}`)

  test('detects JS errors, repairs, and passing remarks accurately', () => {
    expect(jsMarks(jsSum, 'function sumAll(numbers) {\n  return 0\n')).toEqual(['? syntax-error 3'])
    expect(jsMarks(jsSum, 'function wrongName(numbers) {\n  return 0;\n}')).toEqual(['? function-missing 1'])
    expect(jsMarks(jsSum, 'function sumAll(numbers) {\n}')).toEqual(['? empty-function 1'])
    expect(jsMarks(jsSum, 'function sumAll(numbers) {\n  let t = 0;\n  for (const n of numbers) t += n;\n}')).toEqual([
      '? missing-return 1'
    ])
    expect(
      jsMarks(jsSum, 'function sumAll(numbers) {\n  let t = 0;\n  for (const n of numbers) t += n;\n  console.log(t);\n}')
    ).toEqual(['? log-instead-of-return 4'])
    expect(jsMarks(jsSum, 'function sumAll(numbers) {\n  return numbers.foo();\n}')).toEqual([
      '? runtime-error 2'
    ])
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 1;\n  for (const n of numbers) total += n;\n  return total;\n}'
      )
    ).toEqual(['? wrong-start 2'])
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 0;\n  for (const n of numbers) {\n    total += n;\n    return total;\n  }\n  return total;\n}'
      )
    ).toEqual(['? early-return 5'])
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 0;\n  for (const n of numbers) {\n    total = 0;\n    total += n;\n  }\n  return total;\n}'
      )
    ).toEqual(['? reset-in-loop 4'])
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 0;\n  for (let i = 0; i <= numbers.length; i++) {\n    total += numbers[i];\n  }\n  return total;\n}'
      )
    ).toEqual(['? off-by-one-loop 3'])

    // Passing remarks and silence on valid alternatives
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 0;\n  for (let i = 0; i < numbers.length; i++) {\n    total += numbers[i];\n  }\n  return total;\n}'
      )
    ).toEqual(['?! index-loop 3'])
    // Using i meaningfully does not trigger index-loop
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 0;\n  for (let i = 0; i < numbers.length; i++) {\n    total += numbers[i] + i - i;\n  }\n  return total;\n}'
      )
    ).toEqual([])
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 0;\n  for (const n of numbers) total += n;\n  return total;\n}'
      )
    ).toEqual(['! direct-loop 3'])
    // Stays silent when failure has no matching rule
    expect(
      jsMarks(
        jsSum,
        'function sumAll(numbers) {\n  let total = 0;\n  for (const n of numbers) total -= n;\n  return total;\n}'
      )
    ).toEqual([])
  })

  test('recognizes JS known-mistake across renamed variables and detects too-many-steps & endless loops', () => {
    const countTruthyEx = EXERCISES.find((ex) => ex.id === 'javascript/syntax-basics/06-exam-count-truthy')!
    const [known] = analyzeJsCode(
      quickjs,
      '// comment\nfunction countTruthy(arr) {\n  let ans = 0;\n  for (const x of arr) {\n    if (x !== null) ans += 1;\n  }\n  return ans;\n}',
      countTruthyEx
    )
    expect(known).toMatchObject({ rule: 'known-mistake', line: 5 })

    const stockEx = EXERCISES.find((ex) => ex.id === 'javascript/pz-logic-state/06-exam-stock-profit')!
    expect(
      jsMarks(
        stockEx,
        'function maxProfit(prices) {\n  let best = 0;\n  for (let i = 0; i < prices.length; i++) {\n    for (let j = i + 1; j < prices.length; j++) {\n      if (prices[j] - prices[i] > best) best = prices[j] - prices[i];\n    }\n  }\n  return best;\n}'
      )
    ).toEqual(['?! too-many-steps 4'])

    const endlessRes = findJsEndlessLoop(
      quickjs,
      'function sumAll(numbers) {\n  while (true) {}\n}',
      jsSum.testsCode
    )
    expect(endlessRes.map((f) => `${f.mark} ${f.rule} ${f.line}`)).toEqual(['?? endless-loop 2'])
    expect(findJsEndlessLoop(quickjs, jsSum.solutionCode, jsSum.testsCode)).toEqual([])
  })

  test('detects JS constraints, stack overflow base case, program no-output, and strict/sort repairs', () => {
    const revCard = EXERCISES.find((ex) => ex.id === 'javascript/cards/17-reverse-manual')!
    expect(jsMarks(revCard, 'function reverseArray(items) {\n  return [...items].reverse();\n}')).toEqual([
      '? forbidden-shortcut 2'
    ])

    const recEx: Exercise = {
      ...jsSum,
      id: 'test/js-rec',
      constraints: { requireRecursion: 'fact' },
      solutionCode: 'function fact(n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}\n',
      testsCode: 'function run(mod, testCase) {\n  testCase("fact(4)", () => mod.fact(4), 24);\n}\n'
    }
    expect(jsMarks(recEx, 'function fact(n) {\n  let r = 1;\n  for (let i = 2; i <= n; i++) r *= i;\n  return r;\n}')).toEqual([
      '? recursion-required 1'
    ])
    expect(jsMarks(recEx, 'function fact(n) {\n  return n * fact(n - 1);\n}')).toEqual([
      '?? missing-base-case 2'
    ])
    expect(jsMarks(recEx, recEx.solutionCode)).toEqual([])

    const progEx = EXERCISES.find((ex) => ex.id === 'javascript/syntax-basics/07-exam-format-tag')!
    expect(jsMarks(progEx, 'const a = readline();\nconst b = readline();\n')).toEqual(['? no-output 1'])
  })

  test('verifies all JS lint rules and zero false positives on valid ES2023 syntax', async () => {
    const varIssues = await lintJavaScript('var x = 1;\nconsole.log(x);\n')
    expect(varIssues).toHaveLength(1)
    expect(await addJsLintFindings('var x = 1;\nconsole.log(x);\n', true, [])).toMatchObject([
      { rule: 'js-var', mark: '?!', line: 1 }
    ])

    expect(await addJsLintFindings('const x = 1;\nconsole.log(x == 1);\n', false, [])).toMatchObject([
      { rule: 'js-loose-eq', mark: '?!', line: 2 }
    ])
    expect(await addJsLintFindings('console.log(missingVar);\n', false, [])).toMatchObject([
      { rule: 'js-undef', mark: '?', line: 1 }
    ])
    expect(await addJsLintFindings('function f() {\n  const unused = 5;\n  return 1;\n}\n', true, [])).toMatchObject([
      { rule: 'js-unused-var', mark: '?!', line: 2 }
    ])
    expect(await addJsLintFindings('const x = NaN;\nconsole.log(x === NaN);\n', false, [])).toMatchObject([
      { rule: 'js-nan-compare', mark: '?', line: 2 }
    ])
    expect(await addJsLintFindings('const x = 1;\nx = 2;\n', false, [])).toMatchObject([
      { rule: 'js-const-reassign', mark: '?', line: 2 }
    ])

    // Valid ES2023 destructuring, object shorthands, member reads, labeled break, _unused params remain clean
    const cleanCode = `
function f({ a: localA, b = 1 }, _unused) {
  const obj = { localA, b, prop: 3 };
  obj.prop = 4;
  return obj.prop + localA;
}
outer: for (let i = 0; i < 3; i++) {
  if (i === 1) break outer;
}
`
    expect(await lintJavaScript(cleanCode)).toEqual([])
    expect(await addJsLintFindings(cleanCode, true, [])).toEqual([])

    for (const rule of [
      ...JS_LINT_RULES,
      'syntax-error',
      'function-missing',
      'empty-function',
      'log-instead-of-return',
      'missing-return',
      'no-output',
      'runtime-error',
      'missing-base-case',
      'wrong-start',
      'wrong-boundary',
      'strict-equality',
      'sort-lexicographic',
      'off-by-one-loop',
      'early-return',
      'reset-in-loop',
      'endless-loop',
      'index-loop',
      'too-many-steps',
      'direct-loop',
      'uses-library',
      'forbidden-shortcut',
      'recursion-required'
    ]) {
      expect(resolveCoachText(jsSum, { rule, mark: '?', line: 1, detail: 'x' }, 'en').hints.length).toBeGreaterThanOrEqual(
        rule === 'direct-loop' || rule === 'uses-library' ? 0 : 3
      )
    }
  })

  test('records JS steps, call stacks, shared object refs, and recursion', () => {
    const sharedTrace = recordJsTrace(
      quickjs,
      'const a = [1];\nconst b = a;\nb.push(2);\nconsole.log(a);\n',
      '',
      null
    )
    expect(sharedTrace.error).toBeUndefined()
    const last = sharedTrace.steps.at(-1)!
    expect(last.event).toBe('end')
    expect(last.output).toBe('[1, 2]\n')
    const lastVars = Object.fromEntries(last.stack[0]!.variables)
    expect(lastVars.a).toEqual(lastVars.b)
    expect(last.objects).toHaveLength(1)

    const recTrace = recordJsTrace(
      quickjs,
      'function f(n) {\n  if (n === 0) return 0;\n  return f(n - 1);\n}\nf(2);\n',
      '',
      null
    )
    expect(recTrace.error).toBeUndefined()
    const deepest = recTrace.steps.find((s) => s.stack.length === 4)!
    expect(deepest.stack.map((fr) => fr.name)).toEqual(['<module>', 'f', 'f', 'f'])
    expect(recTrace.steps.filter((s) => s.event === 'return')).toHaveLength(3)

    const truncatedTrace = recordJsTrace(quickjs, 'while (true) {}\n', '', null)
    expect(truncatedTrace.truncated).toBe(true)
    expect(truncatedTrace.steps).toHaveLength(1000)
  })
})

describe('exercises with several files', () => {
  const orders = EXERCISES.find((ex) => ex.id === 'python/kl-text-json-paths/04b-orders-module')!
  const withModule = (body: string) => ({ ...orders.solutionFiles, 'orders.py': body })
  const loader = 'import json\nfrom pathlib import Path\n\n\ndef load_orders(path):\n'
  const found = (code: string, files: Record<string, string>) =>
    review(orders, code, files).map(({ rule, line, file }) => `${rule} ${line} ${file ?? 'main.py'}`)
  const withConstraint = (constraints: Exercise['constraints']): Exercise => ({ ...orders, constraints })

  test('a constraint cannot be avoided by moving the code into a module', () => {
    const files = withModule(`${loader}    return json.loads(Path(path).read_text())\n`)
    expect(review(withConstraint({ forbiddenMethods: ['read_text'] }), orders.solutionCode, files)).toEqual([
      expect.objectContaining({ rule: 'forbidden-shortcut', line: 6, file: 'orders.py', detail: '.read_text()' })
    ])
    // The same call in the main file has no file field.
    expect(review(withConstraint({ forbiddenCalls: ['sum'] }), `${orders.solutionCode}\nsum([1])\n`, orders.solutionFiles)[0]).not.toHaveProperty('file')
    expect(review(withConstraint({ forbiddenImports: ['pathlib'] }), orders.solutionCode, files).map((f) => f.file)).toEqual(['orders.py'])
    expect(review(withConstraint({ requireRecursion: 'load_orders' }), orders.solutionCode, files)).toEqual([
      expect.objectContaining({ rule: 'recursion-required', line: 5, file: 'orders.py' })
    ])
  })

  test('a recursive helper in another file counts for requireRecursion', () => {
    const helper = 'import json\nfrom pathlib import Path\n\n\ndef walk(path, depth=1):\n    if depth == 0:\n        return json.loads(Path(path).read_text())\n    return walk(path, depth - 1)\n'
    const files = { ...withModule('from helper import walk\n\n\ndef load_orders(path):\n    return walk(path)\n'), 'helper.py': helper }
    const exercise = { ...withConstraint({ requireRecursion: 'load_orders' }), extraFiles: [...orders.extraFiles, { name: 'helper.py', readOnly: false }] }
    expect(review(exercise, orders.solutionCode, files).map((f) => f.rule)).not.toContain('recursion-required')
  })

  test('a read-only Python file and a data file are not checked', () => {
    const files = { ...orders.solutionFiles, 'helper.py': 'print(sum([1]))\n' }
    const readOnly = { ...orders, extraFiles: [...orders.extraFiles, { name: 'helper.py', readOnly: true }], constraints: { forbiddenCalls: ['sum'] } }
    expect(review(readOnly, orders.solutionCode, files).map((f) => f.rule)).not.toContain('forbidden-shortcut')
    const editableHelper = { ...readOnly, extraFiles: [...orders.extraFiles, { name: 'helper.py', readOnly: false }] }
    expect(review(editableHelper, orders.solutionCode, files).map((f) => f.file)).toEqual(['helper.py'])
  })

  test('an error in a module is shown there', () => {
    expect(found(orders.solutionCode, withModule(`${loader}    return json.loads(Path(path).read_text())[99]\n`))).toEqual(['runtime-error 6 orders.py'])
    expect(found(orders.solutionCode, withModule('def load_orders(path:\n'))).toEqual(['syntax-error 1 orders.py'])
  })

  test('the known mistake of the exercise is still found, with the files of the solution', () => {
    expect(found(orders.commonMistakes[0]!.code, orders.solutionFiles)).toEqual(['known-mistake 7 main.py'])
  })

  test('a loop that never ends in a module is found there', () => {
    const files = withModule('def load_orders(path):\n    while True:\n        pass\n')
    pyodide.globals.get('set_extra_files')(JSON.stringify({ files, editable: ['orders.py'] }))
    pyodide.FS.writeFile('main.py', orders.solutionCode)
    pyodide.FS.writeFile('tests.py', 'def run(mod, case):\n    case("x", lambda: mod.totals_per_customer(), {})\n')
    const reports: string[] = []
    pyodide.globals.get('find_endless_loop')((json: string) => reports.push(json))
    expect(JSON.parse(reports[0]!)).toEqual([{ rule: 'endless-loop', mark: '??', line: 2, file: 'orders.py' }])
  })

  test('Ruff checks each editable Python file, and only those', async () => {
    const { addLintFindings, lintPython } = await import('../src/languages/python/lint')
    const unused = 'import os\n'
    expect((await lintPython(unused)).length).toBe(1)
    expect((await lintPython(unused, 'orders.py', {})).length).toBe(1)
    expect(await lintPython('{"a": 1', 'orders.json')).toEqual([])
    const all = await addLintFindings(unused, true, [], { 'orders.py': unused })
    expect(all.map(({ rule, line, file }) => `${rule} ${line} ${file ?? 'main.py'}`)).toEqual(['F401 1 main.py', 'F401 1 orders.py'])
    // A coach problem in the same line of the same file hides the finding, in another file it does not.
    const problem: CoachFinding = { rule: 'runtime-error', mark: '?', line: 1, file: 'orders.py' }
    expect((await addLintFindings(unused, true, [problem], { 'orders.py': unused })).map((f) => f.rule)).toEqual(['F401', 'runtime-error'])
    // Without a valid main file there are no findings from Ruff.
    expect(await addLintFindings('def (:', true, [], { 'orders.py': unused })).toEqual([])
  })
})
