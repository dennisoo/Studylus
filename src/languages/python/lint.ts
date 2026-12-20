import init, { type Diagnostic, PositionEncoding, Workspace } from '@astral-sh/ruff-wasm-web'
import { type CoachFinding, type CoachMark, isProblem } from '../../shared/coach'
import type { ExtraFiles, LintIssue } from '../runtime'

/** Every rule here needs an explanation in content/python/coach.<locale>.json. */
export const RUFF_RULES = ['F401', 'F632', 'F821', 'F841', 'E711', 'B006']
export const RUFF_SETTINGS = { 'target-version': 'py314', lint: { select: RUFF_RULES } }

let workspace: Promise<Workspace> | undefined

async function check(code: string): Promise<Diagnostic[]> {
  workspace ??= init().then(() => new Workspace(RUFF_SETTINGS, PositionEncoding.Utf16))
  return (await workspace).check(code) as Diagnostic[]
}

const isSyntaxError = (diagnostic: Diagnostic) => diagnostic.code === 'invalid-syntax'

/** Ruff looks at each file on its own, so the other files are not needed. Only Python files are checked. */
export async function lintPython(code: string, name = 'main.py', _files?: ExtraFiles): Promise<LintIssue[]> {
  if (!name.endsWith('.py')) return []
  return (await check(code)).map((diagnostic) => ({
    severity: isSyntaxError(diagnostic) ? 'error' : 'warning',
    message: diagnostic.message,
    from: diagnostic.start_location,
    to: diagnostic.end_location
  }))
}

/** The findings of Ruff in one file, except on lines where the coach already explains a problem. */
async function lintFindingsOf(
  code: string,
  file: string | undefined,
  passed: boolean,
  findings: CoachFinding[]
): Promise<CoachFinding[]> {
  const diagnostics = await check(code)
  // The coach already reports a syntax error, and without a valid program the rest is guesswork.
  if (diagnostics.some(isSyntaxError)) return []
  const problemLines = new Set(
    findings.filter((finding) => isProblem(finding) && finding.file === file).map((finding) => finding.line)
  )
  return diagnostics.flatMap(({ code: rule, message, start_location }): CoachFinding[] => {
    if (!rule || problemLines.has(start_location.row)) return []
    const mark: CoachMark = rule === 'F821' && !passed ? '?' : '?!'
    return [
      {
        rule,
        mark,
        line: start_location.row,
        ...(file ? { file } : {}),
        detail: /`[^`]+`/.exec(message)?.[0] ?? message
      }
    ]
  })
}

/**
 * Adds the findings of Ruff. extra: the Python files of the learner next to the main file, by name.
 * As before, a syntax error in the main file means no Ruff findings at all.
 */
export async function addLintFindings(
  code: string,
  passed: boolean,
  findings: CoachFinding[],
  extra: ExtraFiles = {}
): Promise<CoachFinding[]> {
  if ((await check(code)).some(isSyntaxError)) return findings
  const lintFindings = [...(await lintFindingsOf(code, undefined, passed, findings))]
  for (const [name, text] of Object.entries(extra)) {
    lintFindings.push(...(await lintFindingsOf(text, name, passed, findings)))
  }
  // The main file first, then the others by name.
  return [...findings, ...lintFindings].sort(
    (a, b) => (a.file ?? '').localeCompare(b.file ?? '') || a.line - b.line
  )
}
