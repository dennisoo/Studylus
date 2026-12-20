import type { CoachFinding } from '../../shared/coach'
import type { ExerciseConstraints, TestCaseResult, TestRunResult } from '../../shared/exercise'
import { isPropertyReport, type LeanFiles, type LeanMessage, type LeanResult } from '../../shared/lean'
import type { LintIssue, TestableExercise } from '../runtime'

/**
 * Runs one Lean file: through the Electron bridge in the app, directly in the content tests.
 * files: the other files of the exercise; name: which file `code` is (default Main.lean).
 */
export type LeanExec = (
  code: string,
  timeoutMs: number,
  signal?: AbortSignal,
  files?: LeanFiles,
  name?: string
) => Promise<LeanResult>

export const RUN_TIMEOUT_MS = 15_000
export const TEST_TIMEOUT_MS = 15_000
export const LINT_TIMEOUT_MS = 8_000

const SEPARATOR = '\u001f'

// Comes after the code of the learner, so the line numbers of that code stay the same.
const HARNESS = `

namespace Studylus
def check {α : Type} [BEq α] [Repr α] (name : String) (actual expected : α) : IO Unit :=
  IO.println s!"{name}\\x1f{actual == expected}\\x1f{reprStr actual}\\x1f{reprStr expected}"
end Studylus
`

/** A test case is one line of tests.lean: #eval Studylus.check "name" (actual) (expected) */
const CASE_LINE = /^#eval Studylus\.check "((?:[^"\\]|\\.)*)"/

export function testCaseNames(tests: string): string[] {
  return tests.split('\n').flatMap((line) => {
    const match = CASE_LINE.exec(line)
    return match ? [JSON.parse(`"${match[1]}"`) as string] : []
  })
}

export const lineCount = (code: string) => code.split('\n').length

/** The tests get their own namespace, so their sample values never clash with names of the learner. */
export function buildTestFile(code: string, tests: string): { file: string; testsStart: number } {
  const head = `${code}${HARNESS}\nnamespace Studylus.Tests`
  return { file: `${head}\n${tests}\nend Studylus.Tests\n`, testsStart: lineCount(head) + 1 }
}

export const firstLine = (text: string) => text.split('\n')[0]!.trim()

const NOT_EVALUATED = 'Not evaluated: the code still contains `sorry` or an error.'

const STATUS_ERRORS: Partial<Record<LeanResult['status'], string>> = {
  timeout: 'Time limit exceeded (possible endless recursion or too much work).',
  'deep-recursion': 'The recursion went too deep: too many calls were waiting for a result, so Lean stopped. No results are shown.',
  'too-much-output': 'The program printed too much output and was stopped.',
  missing: 'Lean 4.27.0 is not installed. Open the Lean course from the home page: Studylus offers to install it there.',
  error: 'Studylus could not start Lean.'
}

export function statusError(result: LeanResult): string | undefined {
  const known = STATUS_ERRORS[result.status]
  if (!known) return undefined
  return result.status === 'error' && result.error ? `${known} ${result.error}` : known
}

export function parseTestResults(result: LeanResult, tests: string, testsStart: number): TestRunResult {
  const failure = statusError(result)
  if (failure) return { passed: false, cases: [], error: failure }
  const lines = tests.split('\n')
  const cases: TestCaseResult[] = []
  lines.forEach((line, index) => {
    const match = CASE_LINE.exec(line)
    if (!match) return
    const name = JSON.parse(`"${match[1]}"`) as string
    const at = testsStart + index
    const error = result.messages.find((message) => !message.file && message.severity === 'error' && message.line === at)
    const info = result.messages.find((message) => !message.file && message.severity === 'information' && message.line === at)
    const parts = info?.text.replace(/\n$/, '').split(SEPARATOR)
    if (error || !parts || parts.length !== 4) {
      // Lean keeps a definition with an error as if it said `sorry`, and then refuses to evaluate it.
      const text = error && /depends on the 'sorry' axiom/.test(error.text) ? NOT_EVALUATED : error && firstLine(error.text)
      cases.push({ name, passed: false, error: text || 'This test did not run.' })
      return
    }
    const [, passed, actual, expected] = parts as [string, string, string, string]
    cases.push({ name, passed: passed === 'true', actual, expected })
  })
  if (cases.length === 0) return { passed: false, cases, error: 'No test ran. Is a comment or a block left open?' }
  // Lean goes on after many errors, so tests can pass although the code does not compile.
  const codeError = result.messages.find(
    (message) => message.severity === 'error' && !isPropertyReport(message) && (message.file !== undefined || message.line < testsStart)
  )
  if (codeError) {
    const where = codeError.file ? `${codeError.file}, line ${codeError.line}: ` : ''
    return {
      passed: false,
      cases,
      error: `The code has an error, so it does not count as solved: ${where}${firstLine(codeError.text)}`
    }
  }
  return { passed: cases.every((testCase) => testCase.passed), cases }
}

/**
 * Replaces comments and plain string literals by spaces, keeping lines and columns. Block comments nest in Lean.
 * Interpolated strings (`s!"…{xs.reverse}…"`) stay, because their holes are code.
 */
function codeOnly(code: string): string {
  let out = ''
  let depth = 0
  for (let i = 0; i < code.length; ) {
    const two = code.slice(i, i + 2)
    if (two === '/-') {
      depth++
      out += '  '
      i += 2
    } else if (depth > 0 && two === '-/') {
      depth--
      out += '  '
      i += 2
    } else if (depth > 0) {
      out += code[i] === '\n' ? '\n' : ' '
      i++
    } else if (two === '--') {
      const end = code.indexOf('\n', i)
      const stop = end === -1 ? code.length : end
      out += ' '.repeat(stop - i)
      i = stop
    } else if (code[i] === "'" && !/[\w'.]$/.test(out) && /^'(?:\\.[^'\n]*|[^'\\\n])'/.test(code.slice(i))) {
      // A char literal such as '"' must not open a string. x' is a name, not a char.
      const length = /^'(?:\\.[^'\n]*|[^'\\\n])'/.exec(code.slice(i))![0].length
      out += ' '.repeat(length)
      i += length
    } else if (code[i] === '"') {
      // Text becomes spaces, also across lines; in s!"…" the holes {…} stay, they are code.
      // shortcut: holes of a string nested inside a hole stay blank, so a forbidden call there is missed.
      const interpolated = /[a-z]!$/.test(out)
      out += ' '
      i++
      let holes = 0
      while (i < code.length) {
        const char = code[i]
        if (holes > 0 && char === '"') {
          // A string inside a hole is text too, and its braces must not change the hole depth.
          out += ' '
          i++
          while (i < code.length && code[i] !== '"') {
            if (code[i] === '\\' && i + 1 < code.length) {
              out += ' '
              i++
            }
            out += code[i] === '\n' ? '\n' : ' '
            i++
          }
          if (i < code.length) {
            out += ' '
            i++
          }
        } else if (holes > 0) {
          if (char === '{') holes++
          if (char === '}') holes--
          out += char
          i++
        } else if (char === '\\') {
          out += code[i + 1] === '\n' ? ' \n' : '  '
          i += 2
        } else if (char === '"') {
          out += ' '
          i++
          break
        } else {
          if (interpolated && char === '{') holes = 1
          out += holes > 0 || char === '\n' ? char : ' '
          i++
        }
      }
    } else {
      out += code[i]
      i++
    }
  }
  return out
}

/**
 * Uses of library functions the task forbids, e.g. "List.reverse": written out, or as `xs.reverse`.
 * Dot notation is matched by name alone, so a method of another type with the same name also counts.
 */
export function forbiddenUses(code: string, constraints?: ExerciseConstraints): { name: string; line: number }[] {
  const plain = codeOnly(code)
  const lines = plain.split('\n')
  return (constraints?.forbiddenCalls ?? []).flatMap((name) => {
    const parts = name.split('.')
    const last = parts.pop()!
    const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    // After `open List` (also `open List in`), plain `reverse` means List.reverse too.
    const opened = parts.length > 0 && new RegExp(`(?<![\\w'.])open\\b[^\\n]*\\b${escape(parts.join('.'))}\\b`).test(plain)
    const bare = opened ? `|(?<![\\w'.])${escape(last)}(?![\\w'])` : ''
    // An operator such as ++ has no word boundary. +++, &&& and != are other operators, but a&&!b and !!b do use && and !.
    const same = name.length > 1 ? escape(name[0]!) : ''
    const pattern = !/\w/.test(name) ? new RegExp(`${same && `(?<!${same})`}${escape(name)}(?!=${same && `|${same}`})`) : new RegExp(`(?<![\\w'.])${escape(name)}(?![\\w'])|\\.${escape(last)}(?![\\w'])${bare}`)
    const index = lines.findIndex((line) => pattern.test(line))
    return index === -1 ? [] : [{ name, line: index + 1 }]
  })
}

/**
 * Definitions in foldOnly that walk by themselves: a `match`, pattern arms (`| ... =>`) or a call of their own name.
 * The definition runs from its `def` line to the next line that starts in column 1.
 */
export function foldOnlyBreaks(code: string, constraints?: ExerciseConstraints): { name: string; line: number }[] {
  const lines = codeOnly(code).split('\n')
  const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return (constraints?.foldOnly ?? []).flatMap((name) => {
    const head = new RegExp(`^(?:(?:private|protected|partial)\\s+)*def\\s+${escape(name)}(?![\\w'.])`)
    const start = lines.findIndex((line) => head.test(line))
    if (start === -1) return []
    let end = start + 1
    while (end < lines.length && !/^\S/.test(lines[end]!)) end++
    const short = escape(name.split('.').pop()!)
    // `eval`, `e.eval` and `Expr.eval` all call Expr.eval inside its own definition.
    const self = new RegExp(`(?<![\\w'.])(?:${escape(name)}|${short})(?![\\w'])|\\.${short}(?![\\w'])`)
    for (let i = start; i < end; i++) {
      const text = i === start ? lines[i]!.replace(head, '') : lines[i]!
      if (/(?<![\w'.])match(?![\w'])/.test(text) || /^\s*\|/.test(text)) return [{ name: 'match', line: i + 1 }]
      if (self.test(text)) return [{ name, line: i + 1 }]
    }
    return []
  })
}

/** Forbidden uses in Main.lean and in the other .lean files the learner may edit; file is missing for Main.lean. */
function learnerUses(
  code: string,
  constraints?: ExerciseConstraints,
  files?: LeanFiles
): { name: string; line: number; file?: string }[] {
  const uses = (text: string) => [...forbiddenUses(text, constraints), ...foldOnlyBreaks(text, constraints)]
  return [
    ...uses(code),
    ...Object.entries(files ?? {})
      .filter(([file]) => file.endsWith('.lean'))
      .flatMap(([file, text]) => uses(text).map((use) => ({ ...use, file })))
  ]
}

/** Adds one failing case per forbidden function, like the other languages do. files: the editable extra files. */
export function withConstraints(
  result: TestRunResult,
  code: string,
  constraints?: ExerciseConstraints,
  files?: LeanFiles
): TestRunResult {
  const uses = learnerUses(code, constraints, files)
  if (uses.length === 0) return result
  const cases = [
    ...result.cases,
    ...uses.map(({ name, line, file }) => ({
      name: `Constraint: without ${name}`,
      passed: false,
      output: true,
      expected: `Solve without ${name}`,
      actual: `Used ${name} on line ${line}${file ? ` of ${file}` : ''}`
    }))
  ]
  return { ...result, passed: false, cases }
}

/** Lean counts columns in code points, the editor in UTF-16 units. */
function toUtf16Column(code: string, line: number, column: number): number {
  const text = code.split('\n')[line - 1] ?? ''
  return [...text].slice(0, column).join('').length + 1
}

/** file: the file `code` is; missing = Main.lean. Messages about other files are left out. */
export function lintIssues(code: string, result: LeanResult, file?: string): LintIssue[] {
  const lines = lineCount(code)
  return result.messages
    .filter((message) => message.file === file && message.severity !== 'information' && message.line <= lines)
    .map((message) => {
      const endLine = Math.min(message.endLine, lines)
      return {
        severity: message.severity === 'error' ? 'error' : 'warning',
        message: message.text,
        from: { row: message.line, column: toUtf16Column(code, message.line, message.column) },
        to: { row: endLine, column: toUtf16Column(code, endLine, message.endColumn) }
      }
    })
}

/** What Run shows: every #eval result and every problem with its line, like Lean's infoview. */
export function formatRunOutput(result: LeanResult): string {
  const parts = result.messages.map((message) => {
    const text = message.text.replace(/\n$/, '')
    const where = message.file ? `${message.file} line ${message.line}` : `line ${message.line}`
    if (message.severity === 'information') return `[${where}] ${text}`
    return `[${where}] ${message.severity === 'error' ? 'Error' : 'Warning'}: ${text}`
  })
  const failure = statusError(result)
  if (failure) parts.push(failure)
  if (parts.length === 0) parts.push('No errors. Add #eval to see a value.')
  return `${parts.join('\n')}\n`
}

const RULES: { rule: string; mark: CoachFinding['mark']; test: (message: LeanMessage) => boolean }[] = [
  { rule: 'counter-example', mark: '?', test: isPropertyReport },
  { rule: 'unknown-identifier', mark: '??', test: (m) => m.kind.startsWith('lean.unknownIdentifier') || m.text.startsWith('Unknown identifier') },
  { rule: 'syntax-error', mark: '??', test: (m) => /^(?:unexpected |expected |unterminated )/.test(m.text) },
  { rule: 'missing-cases', mark: '??', test: (m) => m.text.startsWith('Missing cases') },
  { rule: 'termination', mark: '??', test: (m) => /^fail(?:ed)? to (?:show|prove) termination/.test(m.text) },
  { rule: 'missing-instance', mark: '??', test: (m) => m.kind.startsWith('lean.synthInstanceFailed') },
  { rule: 'type-mismatch', mark: '??', test: (m) => /type mismatch/i.test(firstLine(m.text)) },
  { rule: 'lean-error', mark: '??', test: (m) => m.severity === 'error' },
  { rule: 'uses-sorry', mark: '?', test: (m) => m.kind === 'hasSorry' },
  { rule: 'unused-variable', mark: '?!', test: (m) => m.kind === 'linter.unusedVariables' }
]

const backticked = (text: string) => /`([^`]+)`/.exec(text)?.[1]

const SEVERITY_ORDER = { error: 0, warning: 1, information: 2 }

/**
 * Explains what Lean reported about the code of the learner, one finding per line, errors before warnings.
 * testsStart: first line of the tests in the file; an error between the code and the tests means the code
 * left a string or comment open and swallowed what follows.
 */
export function messageFindings(
  code: string,
  result: LeanResult,
  testsStart = Infinity,
  files?: LeanFiles
): CoachFinding[] {
  const findings: CoachFinding[] = []
  const messages = [...result.messages].sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity])
  for (const message of messages) {
    if (message.severity === 'information') continue
    const source = message.file === undefined ? code : files?.[message.file]
    if (source === undefined) continue
    const lines = lineCount(source)
    if (message.line > lines) {
      if (message.file) continue
      const swallowed = message.severity === 'error' && (message.line < testsStart || message.text.startsWith('unterminated '))
      if (swallowed && !findings.some((finding) => finding.mark === '??')) {
        findings.push({ rule: 'syntax-error', mark: '??', line: lines })
      }
      continue
    }
    if (findings.some((finding) => finding.line === message.line && finding.file === message.file)) continue
    const match = RULES.find((candidate) => candidate.test(message))
    if (!match) continue
    const detail =
      match.rule === 'lean-error'
        ? firstLine(message.text)
        : match.rule === 'missing-instance'
          ? message.text.split('\n')[1]?.replace(/\s*\?m\.\d+/g, '').trim()
          : backticked(message.text)
    findings.push({
      rule: match.rule,
      mark: match.mark,
      line: message.line,
      ...(message.file ? { file: message.file } : {}),
      ...(detail ? { detail } : {})
    })
  }
  return findings
}

const lineOf = (code: string, keyword: RegExp) => code.split('\n').findIndex((line) => keyword.test(line.trim())) + 1
const lineOfFirstDef = (code: string) => lineOf(code, /^(?:partial\s+)?def\s/) || 1

/**
 * Line of the function Lean named in a stack overflow: the full name, else its parts from left to right, each one
 * searched after the previous (`outer.go` finds `go` below `outer`, never a foreign top-level `go`).
 */
function lineOfDeep(code: string, deepIn?: string): number {
  const lines = codeOnly(code).split('\n')
  const find = (name: string, from: number) => {
    const n = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    // A where / let rec function may stand alone on its line: `go (x : Nat) : Nat :=`.
    const head = new RegExp(`\\b(?:def|rec|where)\\s+${n}(?![\\w'.])|^\\s*${n}(?![\\w'.])[^\\n]*(?::=|\\s:\\s)`)
    const at = lines.slice(from).findIndex((line) => head.test(line))
    return at === -1 ? -1 : at + from
  }
  // Private names look like _private.<Module>.0.helper.
  const name = deepIn?.replace(/^_private\..*?\.0\./, '')
  let hit = name ? find(name, 0) : -1
  if (name && hit === -1) {
    let from = 0
    for (const part of name.split('.')) {
      const at = find(part, from)
      if (at !== -1) hit = from = at
    }
  }
  return hit === -1 ? lineOfFirstDef(code) : hit + 1
}

export interface LeanTestReport {
  result: TestRunResult
  findings: CoachFinding[]
}

/** Runs the tests, then the coach: Lean's own messages, a missing function, endless recursion, known mistakes. */
export async function checkLean(
  code: string,
  exercise: TestableExercise,
  exec: LeanExec,
  signal?: AbortSignal,
  files?: LeanFiles
): Promise<LeanTestReport> {
  const { file, testsStart } = buildTestFile(code, exercise.testsCode)
  const raw = await exec(file, TEST_TIMEOUT_MS, signal, files)
  // Read-only files are not the learner's code, so a forbidden call there does not count.
  const readOnly = new Set(exercise.extraFiles?.filter((extra) => extra.readOnly).map((extra) => extra.name))
  const editable = Object.fromEntries(Object.entries(files ?? {}).filter(([name]) => !readOnly.has(name)))
  const result = withConstraints(parseTestResults(raw, exercise.testsCode, testsStart), code, exercise.constraints, editable)
  if (raw.status === 'timeout') {
    const line = lineOf(code, /^partial\s+def\s/) || lineOfFirstDef(code)
    return { result, findings: [{ rule: 'endless-loop', mark: '??', line }] }
  }
  if (raw.status === 'deep-recursion') {
    const line = lineOfDeep(code, raw.deepIn)
    return { result, findings: [{ rule: 'deep-recursion', mark: '??', line }] }
  }
  if (raw.status !== 'done') return { result, findings: [] }

  const findings = [
    ...messageFindings(code, raw, testsStart, files),
    ...learnerUses(code, exercise.constraints, editable).map(({ name, line, file }): CoachFinding => ({
      rule: 'forbidden-shortcut',
      mark: '?',
      line,
      ...(file ? { file } : {}),
      detail: name
    }))
  ]
  const codeHasError = findings.some((finding) => finding.mark === '??')
  if (!codeHasError) {
    const missing = raw.messages.find(
      (message) => !message.file && message.line >= testsStart && message.kind.startsWith('lean.unknownIdentifier')
    )
    const name = missing && backticked(missing.text)
    if (name) findings.push({ rule: 'function-missing', mark: '??', line: 1, detail: name })
  }
  if (!result.passed && !signal?.aborted && findings.every((f) => f.rule !== 'function-missing' && f.rule !== 'forbidden-shortcut') && !codeHasError) {
    const known = await matchKnownMistake(code, exercise, result, exec, signal)
    if (known) findings.push(known)
  }
  return { result, findings: findings.sort((a, b) => a.line - b.line) }
}

const sameResults = (a: TestRunResult, b: TestRunResult) =>
  a.cases.length > 0 &&
  a.cases.length === b.cases.length &&
  a.cases.every((one, index) => {
    const other = b.cases[index]!
    return one.passed === other.passed && one.actual === other.actual && one.error === other.error
  })

/** A known mistake is recognized by its behaviour: every test case gives exactly the same result. */
async function matchKnownMistake(
  code: string,
  exercise: TestableExercise,
  result: TestRunResult,
  exec: LeanExec,
  signal?: AbortSignal
): Promise<CoachFinding | null> {
  const candidates = exercise.commonMistakes
    .map((mistake, index) => ({ mistake, index }))
    .filter(({ mistake }) => mistake.rule === 'known-mistake' && mistake.note)
  const outcomes = await Promise.all(
    candidates.map(async ({ mistake }) => {
      const { file, testsStart } = buildTestFile(mistake.code, exercise.testsCode)
      // Before every #eval Lean looks for `sorry`, which takes about 0.25 s with Plausible. Our own code has none.
      // Not for the learner's code: #eval! would also run definitions that contain errors.
      const fast = file.replace(/^#eval Studylus\.check/gm, '#eval! Studylus.check')
      const raw = await exec(fast, TEST_TIMEOUT_MS, signal, exercise.solutionFiles)
      return withConstraints(parseTestResults(raw, exercise.testsCode, testsStart), mistake.code, exercise.constraints)
    })
  )
  const hit = candidates.find((_, index) => sameResults(outcomes[index]!, result))
  if (!hit) return null
  const markedLine = hit.mistake.code.split('\n')[hit.mistake.note!.line - 1]?.trim()
  const userLine = code.split('\n').findIndex((line) => markedLine && line.trim() === markedLine) + 1
  return { rule: 'known-mistake', mark: '?', line: userLine || lineOfFirstDef(code), mistake: hit.index }
}
