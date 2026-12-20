import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { checkLean, foldOnlyBreaks, forbiddenUses, formatRunOutput, lintIssues, messageFindings, testCaseNames, withConstraints } from '../src/languages/lean/check'
import type { TestableExercise } from '../src/languages/runtime'
import { runLean } from '../src/main/lean'
import { plausibleReady, setLeanPackageRoot } from '../src/main/lean-packages'
import { LEAN_MAX_CHARS, leanBuildOrder, leanFilesProblem, leanImports, type LeanMessage, type LeanResult } from '../src/shared/lean'

// Lean needs a moment per file; several files run at once.
const LEAN_TEST_MS = 60_000

const TESTS = [
  '#eval Studylus.check "double 0" (double 0) 0',
  '#eval Studylus.check "double 21" (double 21) 42'
].join('\n')

const exercise = (overrides: Partial<TestableExercise> = {}): TestableExercise => ({
  testsCode: TESTS,
  solutionCode: 'def double (n : Nat) : Nat := 2 * n\n',
  commonMistakes: [],
  idioms: [],
  ...overrides
})

const check = (code: string, ex = exercise()) => checkLean(code, ex, runLean)
const rules = async (code: string, ex = exercise()) => (await check(code, ex)).findings.map((f) => f.rule)

describe('Lean runtime', { timeout: LEAN_TEST_MS }, () => {
  test('shows #eval results and errors with their line', async () => {
    const output = formatRunOutput(await runLean('#eval 1 + 2\n#eval "a" ++ "b"\ndef x : Nat := "no"\n', 10_000))
    expect(output).toContain('[line 1] 3')
    expect(output).toContain('[line 2] "ab"')
    expect(output).toMatch(/\[line 3\] Error: Type mismatch/)
  })

  test('stops endless recursion at the time limit', async () => {
    const result = await runLean('partial def f (n : Nat) : Nat := f (n + 1)\n#eval f 0\n', 2_000)
    expect(result.status).toBe('timeout')
  })

  test('stops when the signal is aborted', async () => {
    const controller = new AbortController()
    const pending = runLean('partial def f (n : Nat) : Nat := f (n + 1)\n#eval f 0\n', 20_000, controller.signal)
    setTimeout(() => controller.abort(), 1_500)
    expect((await pending).status).toBe('stopped')
  })

  test('lint columns count UTF-16 units', async () => {
    const code = 'def f (α : Nat) : Nat := "x"\n'
    const [issue] = lintIssues(code, await runLean(code, 10_000))
    expect(issue?.severity).toBe('error')
    expect(code.slice(issue!.from.column - 1, issue!.to.column - 1)).toBe('"x"')
  })

  test('finds forbidden library functions in code, but not in comments or strings', () => {
    const forbid = { forbiddenCalls: ['List.reverse'] }
    expect(forbiddenUses('def f (xs : List Nat) := xs.reverse\n', forbid)).toEqual([{ name: 'List.reverse', line: 1 }])
    expect(forbiddenUses('-- no\ndef f (xs : List Nat) := List.reverse xs\n', forbid)).toEqual([{ name: 'List.reverse', line: 2 }])
    expect(forbiddenUses('def f (xs : List Nat) := (xs.map id) |>.reverse\n', forbid)).toHaveLength(1)
    expect(forbiddenUses('def f (xs : List Nat) := s!"{xs.reverse} done"\n', forbid)).toHaveLength(1)
    expect(forbiddenUses('open List\ndef f (xs : List Nat) := reverse xs\n', forbid)).toEqual([{ name: 'List.reverse', line: 2 }])
    expect(forbiddenUses('/- a /- b -/ List.reverse -/\ndef s := s!"x" ++ "xs.reverse"\n', forbid)).toEqual([])
    expect(forbiddenUses('def f (xs : List Nat) : List Nat := open List in reverse xs\n', forbid)).toHaveLength(1)
    expect(forbiddenUses('def s := "line1\nxs.reverse"\n', forbid)).toEqual([])
    expect(forbiddenUses('def f (xs : List Nat) := let _ := "a\nb"; xs.reverse\n', forbid)).toEqual([{ name: 'List.reverse', line: 2 }])
    expect(forbiddenUses('def f (xs : List Nat) := let _ := \'"\'; let _ := \'\\\'\'; xs.reverse\n', forbid)).toHaveLength(1)
    expect(forbiddenUses('def f (xs : List Nat) := s!"{({ x := 1 } : P).x + xs.reverse.length}"\n', forbid)).toHaveLength(1)
    expect(forbiddenUses("def f' := 1\ndef g := f' + f'\ndef s := \"xs.reverse\"\n", forbid)).toEqual([])
    expect(forbiddenUses('-- not xs.reverse\n/- List.reverse -/\ndef s := "xs.reverse"\ndef myReverse := 1\ndef reverse\' := 2\n', forbid)).toEqual([])
  })

  test('ticket shop forbids reference access but allows local names get and set', () => {
    const { constraints } = JSON.parse(readFileSync('content/lean/fp-concurrency/07b-fix-ticket-shop/exercise.json', 'utf8'))
    expect(forbiddenUses('let get <- left.modifyGet reserve\nlet set := get\nreturn set', constraints)).toEqual([])
    for (const name of ['get', 'set']) {
      for (const code of [`left.${name}`, `ST.Ref.${name} left`, `open ST.Ref in ${name} left`]) {
        expect(forbiddenUses(code, constraints)).toEqual([{ name: `ST.Ref.${name}`, line: 1 }])
      }
    }
  })

  test('a forbidden operator is found with and without spaces, but not in strings', () => {
    const forbid = { forbiddenCalls: ['++'] }
    expect(forbiddenUses('def f (xs : List Nat) := xs ++ xs\n', forbid)).toHaveLength(1)
    expect(forbiddenUses('def f (xs : List Nat) := xs++xs\n', forbid)).toHaveLength(1)
    expect(forbiddenUses('-- a ++ b\ndef s := "++"\n', forbid)).toEqual([])
    for (const code of ['def f := (++)\n', 'def f := [1]++[2]\n']) expect(forbiddenUses(code, forbid)).toHaveLength(1)
    expect(forbiddenUses('def f := xs +++ ys\n', forbid)).toEqual([])
    const uses = (code: string) => forbiddenUses(code, { forbiddenCalls: ['&&', '!'] }).map(({ name }) => name)
    expect(uses('def f := a&&!b\n')).toEqual(['&&', '!'])
    expect(uses('def f := !!b\n')).toEqual(['!'])
    expect(uses('def f := a &&& b != c\n')).toEqual([])
  })

  test('strings inside a hole of an interpolated string are text, not code', () => {
    const forbid = { forbiddenCalls: ['++'] }
    expect(forbiddenUses('def f := s!"{if true then "++" else "ok"}"\n', forbid)).toEqual([])
    expect(forbiddenUses('def a := s!"{"}"}"\ndef b (xs ys : List Nat) := xs ++ ys\n', forbid)).toEqual([{ name: '++', line: 2 }])
  })

  test('a task that prints directly does not make a normal run an error', async () => {
    const run = (code: string) => runLean(`${code}\n`, 20_000)
    for (const text of ['"from task"', '"deep recursion"']) {
      const result = await run(`#eval do let t ← IO.asTask (IO.eprintln ${text}); let _ ← IO.wait t`)
      expect(result.status).toBe('done')
    }
    const result = await run('#eval do let t ← IO.asTask (IO.println "from task"); let _ ← IO.wait t')
    expect(result.status).toBe('done')
  })

  test('a deep recursion is reported at the function Lean names, also where / let rec / namespace / private', async () => {
    const at = async (deepIn: string, code: string) => {
      const exec = async () => ({ messages: [], status: 'deep-recursion' as const, deepIn })
      const ex = exercise({ testsCode: TESTS })
      return (await checkLean(code, ex, exec)).findings[0]?.line
    }
    expect(await at('outer.go', 'def go := 1\ndef outer (n : Nat) :=\n  go n\nwhere\n  go (k : Nat) : Nat := k\n')).toBe(5)
    expect(await at('Foo.bad', 'def x := 1\nnamespace Foo\n-- def bad\ndef bad := 1\nend Foo\n')).toBe(4)
    expect(await at('_private.Main.0.helper', 'def x := 1\nprivate def helper := 1\n')).toBe(2)
    expect(await at('nowhere', 'def x := 1\n')).toBe(1)
  })

  test('forbidden functions count in the editable extra files too', () => {
    const forbid = { forbiddenCalls: ['List.reverse'] }
    const result = withConstraints({ passed: true, cases: [] }, 'import Helper\n', forbid, { 'Helper.lean': 'def rev (xs : List Nat) := xs.reverse\n' })
    expect(result.passed).toBe(false)
    expect(result.cases[0]?.actual).toBe('Used List.reverse on line 1 of Helper.lean')
  })

  test('foldOnly finds a match, pattern arms or a call of the function itself', () => {
    const only = { foldOnly: ['Tree.size'] }
    const fold = 'def Tree.size (t : Tree) : Nat :=\n  t.fold 0 (fun l _ r => l + 1 + r)\n'
    expect(foldOnlyBreaks(fold, only)).toEqual([])
    expect(foldOnlyBreaks('def Tree.size : Tree -> Nat\n  | .leaf => 0\n  | .node l _ r => l.size + 1 + r.size\n', only)).toEqual([{ name: 'match', line: 2 }])
    expect(foldOnlyBreaks('def Tree.size (t : Tree) : Nat :=\n  match t with\n  | _ => 0\n', only)).toEqual([{ name: 'match', line: 2 }])
    expect(foldOnlyBreaks('def Tree.size (t : Tree) : Nat :=\n  if true then 0 else size t\n', only)).toEqual([{ name: 'Tree.size', line: 2 }])
    // Comments and the next definition do not count.
    expect(foldOnlyBreaks(`${fold}-- no match here\ndef other : Nat := match 1 with | _ => 0\n`, only)).toEqual([])
  })

  test('the main file may not have a device or library name', () => {
    expect(leanFilesProblem('', 'CON.lean', undefined)).toBe('Invalid file name.')
    expect(leanFilesProblem('', 'Init.lean', undefined)).toMatch(/Lean library/)
    expect(leanFilesProblem('', 'Main.lean', undefined)).toBeNull()
  })

  test('reads the names of the test cases', () => {
    expect(testCaseNames(TESTS)).toEqual(['double 0', 'double 21'])
  })
})

describe('Lean tests and coach', { timeout: LEAN_TEST_MS }, () => {
  test('the right solution passes without findings', async () => {
    const report = await check('def double (n : Nat) : Nat := 2 * n\n')
    expect(report.result.passed).toBe(true)
    expect(report.result.cases.map((c) => c.passed)).toEqual([true, true])
    expect(report.findings).toEqual([])
  })

  test('a wrong result fails with actual and expected', async () => {
    const report = await check('def double (n : Nat) : Nat := n + 2\n')
    expect(report.result.passed).toBe(false)
    expect(report.result.cases[1]).toMatchObject({ passed: false, actual: '23', expected: '42' })
  })

  test('sorry fails the tests and is explained', async () => {
    const report = await check('def double (n : Nat) : Nat := sorry\n')
    expect(report.result.passed).toBe(false)
    expect(report.findings.map((f) => f.rule)).toEqual(['uses-sorry'])
    expect(report.result.cases[0]?.error).toBe('Not evaluated: the code still contains `sorry` or an error.')
  })

  test.each([
    ['unknown-identifier', 'def double (n : Nat) : Nat := m * 2\n'],
    ['type-mismatch', 'def double (n : Nat) : Nat := "two"\n'],
    ['missing-instance', 'def double (n : Nat) : Nat := n * "2"\n'],
    ['syntax-error', 'def double (n : Nat) : Nat := n *\n'],
    ['missing-cases', 'def double : Nat → Nat\n  | 0 => 0\n'],
    ['termination', 'def double : Nat → Nat\n  | n => double (n + 1)\n'],
    ['unused-variable', 'def double (n : Nat) : Nat := 2 * n\ndef helper (a b : Nat) : Nat := a\n']
  ])('%s', async (rule, code) => {
    expect(await rules(code)).toContain(rule)
  })

  test('missing-instance names the types without placeholders', async () => {
    const report = await check('def double (n : Nat) : Nat := n * "2"\n')
    expect(report.findings).toEqual([{ rule: 'missing-instance', mark: '??', line: 1, detail: 'HMul Nat String' }])
  })

  test('function-missing when the tests call an unknown function', async () => {
    const report = await check('def twice (n : Nat) : Nat := 2 * n\n')
    expect(report.findings).toEqual([{ rule: 'function-missing', mark: '??', line: 1, detail: 'double' }])
  })

  test('endless recursion is reported at the partial def', async () => {
    const code = '-- loops\npartial def double (n : Nat) : Nat := double n\n'
    const report = await check(code)
    expect(report.result.passed).toBe(false)
    expect(report.findings).toEqual([{ rule: 'endless-loop', mark: '??', line: 2 }])
  })

  test('recursion that goes too deep is reported at its function, not as a run without errors', async () => {
    const deep = 'def helper (n : Nat) : Nat := n\ndef sumTo : Nat -> Nat\n  | 0 => 0\n  | n + 1 => (n + 1) + sumTo n\n'
    const run = await runLean(`${deep}#eval sumTo 10000000\n`, 20_000)
    expect(run.status).toBe('deep-recursion')
    expect(formatRunOutput(run)).toMatch(/went too deep/)
    const report = await check(`${deep}def double (n : Nat) : Nat := n + sumTo 10000000\n`)
    expect(report.result.passed).toBe(false)
    expect(report.findings).toEqual([{ rule: 'deep-recursion', mark: '??', line: 2 }])
  })

  test('a known mistake is recognized by its behaviour, not by its text', async () => {
    const mistake = {
      label: 'adds instead of multiplying',
      code: 'def double (n : Nat) : Nat :=\n  n + 2\n',
      rule: 'known-mistake',
      note: { line: 2, i18n: { en: { what: 'x', why: 'y', hints: [] } } }
    }
    const ex = exercise({ commonMistakes: [mistake] })
    const same = await check('def double (k : Nat) : Nat :=\n  2 + k\n', ex)
    expect(same.findings).toEqual([{ rule: 'known-mistake', mark: '?', line: 1, mistake: 0 }])
    const marked = await check('-- try\ndef double (n : Nat) : Nat :=\n  n + 2\n', ex)
    expect(marked.findings[0]).toMatchObject({ rule: 'known-mistake', line: 3 })
    expect((await check('def double (n : Nat) : Nat := n + 3\n', ex)).findings).toEqual([])
  })

  test('an error in the code fails the run, even when Lean recovers and the cases pass', async () => {
    const helper = 'def double (n : Nat) : Nat := 2 * n\ndef broken : Nat := "x"\n'
    const report = await check(helper)
    expect(report.result.cases.every((c) => c.passed)).toBe(true)
    expect(report.result.passed).toBe(false)
    expect(report.result.error).toMatch(/does not count as solved/)
    const redundant = await check('def double (n : Nat) : Nat :=\n  match n with\n  | k => 2 * k\n  | 0 => 0\n')
    expect(redundant.result.passed).toBe(false)
  })

  test('sample values in the tests do not clash with names of the learner', async () => {
    const tests = 'def sample : Nat := 21\n#eval Studylus.check "double sample" (double sample) 42'
    const ex = exercise({ testsCode: tests })
    const report = await check('def double (n : Nat) : Nat := 2 * n\ndef sample : Nat := 5\n', ex)
    expect(report.result.passed).toBe(true)
  })

  test('an open string that swallows the rest is a syntax error in the last line', async () => {
    const report = await check('def double (n : Nat) : Nat := 2 * n\ndef s : String := "open\n')
    expect(report.result.passed).toBe(false)
    expect(report.findings.map((f) => [f.rule, f.line])).toContainEqual(['syntax-error', 3])
  })

  test('a wrong termination_by is a termination problem', async () => {
    const code = 'def double (n : Nat) : Nat := 2 * n\ndef g (a b : Nat) : Nat :=\n  if b = 0 then a else g b (a % b)\ntermination_by b\n'
    expect(await rules(code)).toContain('termination')
  })

  test('code that leaves a block comment open runs no test', async () => {
    const report = await check('def double (n : Nat) : Nat := 2 * n\n/- unfinished\n')
    expect(report.result.passed).toBe(false)
  })
})

test('every Lean coach rule has an explanation', () => {
  const texts = JSON.parse(readFileSync('content/lean/coach.en.json', 'utf8')) as Record<string, unknown>
  for (const rule of [
    'unknown-identifier',
    'syntax-error',
    'missing-cases',
    'termination',
    'type-mismatch',
    'missing-instance',
    'lean-error',
    'uses-sorry',
    'unused-variable',
    'function-missing',
    'forbidden-shortcut',
    'endless-loop',
    'deep-recursion',
    'counter-example'
  ]) {
    expect(texts, rule).toHaveProperty(rule)
  }
})

describe('Lean files: pure logic', () => {
  test('reads the imports of a header, not those in comments or after code', () => {
    expect(leanImports('import Shapes\nimport Std.Data\n#eval 1\nimport Late\n')).toEqual(['Shapes', 'Std.Data'])
    expect(leanImports('-- c\n/- a /- nested -/ import No -/\nmodule\npublic import all Shapes\n')).toEqual(['Shapes'])
    expect(leanImports('def x := 1\nimport Late\n')).toEqual([])
  })

  test('orders files dependencies first and refuses circles', () => {
    const sources = { 'Main.lean': 'import B\nimport Std', 'B.lean': 'import A', 'A.lean': '-- none', 'C.lean': '' }
    expect(leanBuildOrder('Main.lean', sources)).toEqual({ order: ['A.lean', 'B.lean'] })
    expect(leanBuildOrder('A.lean', sources)).toEqual({ order: [] })
    expect(leanBuildOrder('Main.lean', { 'Main.lean': 'import A', 'A.lean': 'import B', 'B.lean': 'import A' })).toEqual({
      error: 'These files import each other in a circle: A.lean -> B.lean -> A.lean'
    })
    expect(leanBuildOrder('Main.lean', { 'Main.lean': 'import Main' }).error).toMatch(/circle/)
  })

  test('validates file names and sizes', () => {
    const problem = (files: unknown, name: unknown = 'Main.lean') => leanFilesProblem('', name, files)
    expect(problem(undefined)).toBeNull()
    expect(problem({ 'Shapes.lean': 'x', 'data.json': '{}' })).toBeNull()
    for (const bad of ['../x.lean', 'a/b.lean', 'a\\b.lean', 'x', '.lean', 'lean-toolchain', 'NUL.txt', 'Init.lean']) {
      expect(problem({ [bad]: 'x' }), bad).not.toBeNull()
    }
    expect(problem({ 'A.lean': 'x', 'a.lean': 'y' })).toMatch(/Two files/)
    expect(problem({ 'A.lean': 1 })).not.toBeNull()
    expect(problem([])).not.toBeNull()
    expect(problem('x')).not.toBeNull()
    expect(problem({ 'A.lean': 'x'.repeat(LEAN_MAX_CHARS + 1) })).toMatch(/too long/)
    expect(problem({}, '../Main.lean')).not.toBeNull()
  })

  test('messages of extra files are mapped to their file', () => {
    const message = (file?: string, line = 1): LeanMessage => ({
      severity: 'error', line, column: 0, endLine: line, endColumn: 1, text: 'Unknown identifier `x`', kind: '', ...(file ? { file } : {})
    })
    const result: LeanResult = { status: 'done', messages: [message('Shapes.lean', 2), message()] }
    expect(formatRunOutput(result)).toBe('[Shapes.lean line 2] Error: Unknown identifier `x`\n[line 1] Error: Unknown identifier `x`\n')
    expect(lintIssues('a\n', result)).toHaveLength(1)
    expect(lintIssues('a\nb\n', result, 'Shapes.lean')).toHaveLength(1)
    expect(messageFindings('a\n', result, Infinity, { 'Shapes.lean': 'x\ny\n' }).map((f) => f.file)).toEqual(['Shapes.lean', undefined])
  })
})

describe('Lean with several files', { timeout: LEAN_TEST_MS }, () => {
  const shapes = 'def area (r : Nat) : Nat := r * r\n'
  const main = 'import Shapes\n#eval area 3\n'

  test('Main imports an extra file and reads a data file', async () => {
    const result = await runLean(main + '#eval IO.FS.readFile "data.txt"\n', 20_000, undefined, { 'Shapes.lean': shapes, 'data.txt': 'hello' })
    expect(result.status).toBe('done')
    expect(result.messages.map((m) => m.text)).toEqual(['9', '"hello"'])
  })

  test('an error in the extra file is reported with its file and line', async () => {
    const result = await runLean(main, 20_000, undefined, { 'Shapes.lean': `${shapes}def bad : Nat := "x"\n` })
    expect(result.messages).toHaveLength(1)
    expect(result.messages[0]).toMatchObject({ file: 'Shapes.lean', line: 2, severity: 'error' })
    const report = await checkLean(main, exercise(), runLean, undefined, { 'Shapes.lean': `${shapes}def bad : Nat := "x"\n` })
    expect(report.result.passed).toBe(false)
    expect(report.findings[0]).toMatchObject({ file: 'Shapes.lean', line: 2 })
  })

  test('checks an extra file with the others available', async () => {
    const result = await runLean('import Base\ndef y : Nat := "no"\n', 20_000, undefined, { 'Base.lean': 'def x := 1\n', 'Main.lean': 'import Shapes' }, 'Shapes.lean')
    expect(result.messages.map((m) => [m.file, m.line])).toEqual([['Shapes.lean', 2]])
    expect(lintIssues('import Base\ndef y : Nat := "no"\n', result, 'Shapes.lean')).toHaveLength(1)
  })

  test('refuses a circle and bad file names without starting Lean', async () => {
    const circle = await runLean('import B\n', 5_000, undefined, { 'B.lean': 'import Main\n' })
    expect(circle).toMatchObject({ status: 'error', error: expect.stringMatching(/circle/) })
    const bad = await runLean('#eval 1\n', 5_000, undefined, { '../Evil.lean': 'x' })
    expect(bad).toMatchObject({ status: 'error', error: expect.stringMatching(/Invalid file name/) })
  })

  test('the time limit covers the extra files too', async () => {
    const slow = 'partial def f (n : Nat) : Nat := f (n + 1)\n#eval f 0\n'
    const result = await runLean(main, 2_000, undefined, { 'Shapes.lean': `${shapes}${slow}` })
    expect(result.status).toBe('timeout')
  })
})

// The first run compiles the package.
describe('Lean with the bundled Plausible package', { timeout: 300_000 }, () => {
  const property = (body: string) => `import Plausible\nopen Plausible\ndef double (n : Nat) : Nat := 2 * n\n#eval Testable.check (${body}) { randomSeed := some 1 }\n`

  test('tests a property, also when an extra file imports the package', async () => {
    const run = await runLean(property('∀ n : Nat, double n = n + n'), 30_000)
    expect(run.messages.map((m) => [m.severity, m.text])).toEqual([['information', 'Unable to find a counter-example']])
    const files = { 'Props.lean': 'import Plausible\ndef half (n : Nat) : Nat := n / 2\n' }
    expect((await runLean('import Props\n#eval half 4\n', 30_000, undefined, files)).messages.map((m) => m.text)).toEqual(['2'])
  })

  test('a counter-example is explained, but does not count as broken code', async () => {
    const report = await check(property('∀ n : Nat, double n = n'))
    expect(report.result.passed).toBe(true)
    expect(report.findings).toEqual([{ rule: 'counter-example', mark: '?', line: 4 }])
    expect(await rules(property('∀ n : Nat, double n = n + n'))).toEqual([])
    expect(await rules(property('∀ n : Nat, n > 5000 → double n > n'))).toEqual(['counter-example'])
    expect(await rules(property('∀ n : Nat, double n = n').replace(':= some 1', ':= some 1, quiet := true'))).toEqual(['counter-example'])
    // An error of the learner that only sounds like a report stays an error.
    expect(await rules('def double (n : Nat) : Nat := 2 * n\n#eval (throw (IO.userError "Gave up after failing to generate input") : IO Unit)\n')).toEqual(['lean-error'])
  })

  test('a stopped run returns at once', async () => {
    const controller = new AbortController()
    const pending = runLean(property('∀ n : Nat, double n = n + n'), 30_000, controller.signal)
    controller.abort()
    expect((await pending).status).toBe('stopped')
  })

  test('a damaged package folder is built again', async () => {
    const root = mkdtempSync(join(tmpdir(), 'studylus-damaged-'))
    setLeanPackageRoot(root)
    try {
      mkdirSync(join(root, 'plausible-4.27.0'))
      expect(plausibleReady()).toBe(false)
      const run = await runLean(property('∀ n : Nat, double n = n + n'), 30_000)
      expect(run.messages.map((m) => m.text)).toEqual(['Unable to find a counter-example'])
    } finally {
      setLeanPackageRoot(join(tmpdir(), 'studylus-lean-packages'))
      rmSync(root, { recursive: true, force: true, maxRetries: 3 })
    }
  })

  test('a file may not take the name of the package', () => {
    expect(leanFilesProblem('', 'Main.lean', { 'Plausible.lean': '' })).toMatch(/Lean library/)
  })
})
