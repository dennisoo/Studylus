import type { LeanResult } from '../../shared/lean'
import { LEAN_MAIN_FILE, LEAN_VERSION } from '../../shared/lean'
import type { ExtraFiles, LanguageSetup, LintIssue, Run, RunHandlers, TestableExercise, TestRunHandlers } from '../runtime'
import { checkLean, formatRunOutput, type LeanExec, LINT_TIMEOUT_MS, lintIssues, RUN_TIMEOUT_MS } from './check'

const MISSING_BRIDGE: LeanResult = { messages: [], status: 'error', error: 'Lean only runs in the desktop app.' }

/** Runs Lean in the Electron main process; aborting the signal stops the Lean process. */
const exec: LeanExec = async (code, timeoutMs, signal, files, name) => {
  const bridge = window.studylusLean
  if (!bridge) return MISSING_BRIDGE
  if (signal?.aborted) return { messages: [], status: 'stopped' }
  const runId = crypto.randomUUID()
  const stop = () => void bridge.stop(runId)
  signal?.addEventListener('abort', stop)
  try {
    return await bridge.run(runId, code, timeoutMs, files, name)
  } finally {
    signal?.removeEventListener('abort', stop)
  }
}

// Lean has no packages; the second parameter only keeps the signature of the other languages.
export function runLean(code: string, handlers: RunHandlers, _packages?: readonly string[], files?: ExtraFiles): Run {
  const controller = new AbortController()
  void exec(code, RUN_TIMEOUT_MS, controller.signal, files)
    .catch((error: unknown): LeanResult => ({ messages: [], status: 'error', error: String(error) }))
    .then((result) => {
      if (controller.signal.aborted) return
      handlers.onOutput(formatRunOutput(result))
      handlers.onEnd()
    })
  return { sendInput: () => {}, stop: () => controller.abort() }
}

export function runLeanTests(code: string, exercise: TestableExercise, handlers: TestRunHandlers, files?: ExtraFiles): Run {
  const controller = new AbortController()
  void checkLean(code, exercise, exec, controller.signal, files)
    .catch((error: unknown) => ({ result: { passed: false, cases: [], error: String(error) }, findings: [] }))
    .then(({ result, findings }) => {
      if (controller.signal.aborted) return
      handlers.onResult(result)
      handlers.onCoach(findings)
      handlers.onEnd()
    })
  return { sendInput: () => {}, stop: () => controller.abort() }
}

// Only the newest lint run matters: typing on stops the Lean process of the one before.
let lintRun: AbortController | undefined

export async function lintLean(code: string, name = LEAN_MAIN_FILE, files?: ExtraFiles): Promise<LintIssue[]> {
  lintRun?.abort()
  const controller = new AbortController()
  lintRun = controller
  const result = await exec(code, LINT_TIMEOUT_MS, controller.signal, files, name)
  return lintIssues(code, result, name === LEAN_MAIN_FILE ? undefined : name)
}

export const leanSetup: LanguageSetup = {
  name: `Lean ${LEAN_VERSION}`,
  async status() {
    const status = await window.studylusLean?.status()
    return status ? { ready: status.elan && status.toolchain, commands: status.commands } : null
  },
  install: async (onLog) => (await window.studylusLean?.install(onLog)) ?? { ok: false, error: MISSING_BRIDGE.error },
  cancel: () => void window.studylusLean?.cancelInstall()
}
