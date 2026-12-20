import type { CoachFinding } from '../../shared/coach'
import type { TestRunResult } from '../../shared/exercise'
import type { Trace } from '../../shared/trace'
import {
  countersOf,
  INPUT_LENGTH,
  inputBytesOf,
  PENDING_OUTPUT,
  type RunMessage,
  SHARED_BYTES,
  type WorkerMessage
} from '../channel'
import type { ExtraFiles, Run, RunHandlers, TestableExercise, TestRunHandlers, TraceHandlers } from '../runtime'
import { addJsLintFindings } from './lint'

/** The message field for the extra files; absent without files, so a one-file run sends what it always sent. */
const filesField = (files?: ExtraFiles): { files?: Record<string, string> } =>
  files && Object.keys(files).length > 0 ? { files: { ...files } } : {}

const createWorker = () => new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })

// Fresh worker per run; next one pre-warms in the background.
let nextWorker = createWorker()

function launchWorker(
  buildMessage: (shared: SharedArrayBuffer) => RunMessage,
  onMessage: (data: WorkerMessage, stop: () => void) => void,
  onError: (message: string, stop: () => void) => void
): Run {
  const worker = nextWorker
  const shared = new SharedArrayBuffer(SHARED_BYTES)
  const counters = countersOf(shared)

  const stop = () => {
    worker.onmessage = null
    worker.onerror = null
    worker.terminate()
    if (nextWorker === worker) nextWorker = createWorker()
  }

  worker.onmessage = ({ data }: MessageEvent<WorkerMessage>) => {
    if (data.type === 'output') {
      Atomics.sub(counters, PENDING_OUTPUT, 1)
      Atomics.notify(counters, PENDING_OUTPUT)
    }
    onMessage(data, stop)
  }

  worker.onerror = (event) => {
    onError(event.message, stop)
  }

  worker.postMessage(buildMessage(shared))

  return {
    sendInput(line) {
      const bytes = new TextEncoder().encode(line)
      inputBytesOf(shared).set(bytes)
      Atomics.store(counters, INPUT_LENGTH, bytes.length)
      Atomics.notify(counters, INPUT_LENGTH)
    },
    stop
  }
}

export function runJavaScript(
  code: string,
  handlers: RunHandlers,
  _packages?: readonly string[],
  files?: ExtraFiles
): Run {
  return launchWorker(
    (shared) => ({ kind: 'run', code, ...filesField(files), shared }),
    (data, stop) => {
      switch (data.type) {
        case 'output':
          handlers.onOutput(data.text)
          break
        case 'input':
          handlers.onInputRequest()
          break
        case 'end':
          stop()
          handlers.onEnd()
      }
    },
    (message, stop) => {
      stop()
      handlers.onOutput(`\nJavaScript exited unexpectedly: ${message}\n`)
      handlers.onEnd()
    }
  )
}

const TEST_TIMEOUT_MS = 5_000
const COACH_TIMEOUT_MS = 5_000
const ENDLESS_LOOP_TIMEOUT_MS = 10_000
const TRACE_TIMEOUT_MS = 10_000

export function runJavaScriptTests(
  code: string,
  exercise: TestableExercise,
  handlers: TestRunHandlers,
  files?: ExtraFiles
): Run {
  let finished = false
  let result: TestRunResult | undefined
  let activeRun: Run | undefined
  let timer: ReturnType<typeof setTimeout> | undefined

  const setTimer = (onTimeout: () => void, ms: number) => {
    clearTimeout(timer)
    timer = setTimeout(onTimeout, ms)
  }
  // The coach and the linter only judge the files the learner can change.
  const readOnly = new Set(exercise.extraFiles?.filter((file) => file.readOnly).map((file) => file.name))
  const editable = readOnly.size > 0 ? Object.keys(files ?? {}).filter((name) => !readOnly.has(name)) : undefined

  const report = (next: TestRunResult) => {
    if (result) {
      console.error(next.error)
      return
    }
    result = next
    handlers.onResult(next)
  }

  const finish = async (findings: CoachFinding[]) => {
    clearTimeout(timer)
    activeRun?.stop()
    const all = await addJsLintFindings(code, result?.passed ?? false, findings, files, editable).catch((error) => {
      console.error('JS linter failed', error)
      return findings
    })
    if (finished) return
    finished = true
    handlers.onCoach(all)
    handlers.onEnd()
  }

  const onTestTimeout = () => {
    activeRun?.stop()
    report({ passed: false, cases: [], error: 'Time limit exceeded (possible infinite loop).' })
    activeRun = launch((shared) => ({
      kind: 'endless-loop',
      code,
      ...filesField(files),
      tests: exercise.testsCode,
      shared
    }))
    setTimer(() => void finish([]), ENDLESS_LOOP_TIMEOUT_MS)
  }

  const launch = (buildMessage: (shared: SharedArrayBuffer) => RunMessage) =>
    launchWorker(
      buildMessage,
      (data) => {
        if (data.type === 'test-result') {
          report(data.result)
          setTimer(() => void finish([]), COACH_TIMEOUT_MS)
        } else if (data.type === 'coach') {
          void finish(data.findings)
        } else if (data.type === 'end') {
          void finish([])
        }
      },
      (message) => {
        report({ passed: false, cases: [], error: `Tests ended unexpectedly: ${message}` })
        void finish([])
      }
    )

  activeRun = launch((shared) => ({
    kind: 'test',
    code,
    ...filesField(files),
    tests: exercise.testsCode,
    solution: exercise.solutionCode,
    coach: { mistakes: exercise.commonMistakes, idioms: exercise.idioms },
    constraints: exercise.constraints ?? {},
    ...(editable ? { editableFiles: editable } : {}),
    shared
  }))

  setTimer(onTestTimeout, TEST_TIMEOUT_MS)

  return {
    sendInput: () => {},
    stop() {
      finished = true
      clearTimeout(timer)
      activeRun?.stop()
    }
  }
}

export function traceJavaScript(
  code: string,
  tests: string,
  target: string | null,
  handlers: TraceHandlers,
  _packages?: readonly string[],
  files?: ExtraFiles
): Run {
  let timer: ReturnType<typeof setTimeout>
  const finish = (trace: Trace | null) => {
    clearTimeout(timer)
    run.stop()
    handlers.onTrace(trace)
  }
  const run = launchWorker(
    (shared) => ({ kind: 'trace', code, ...filesField(files), tests, target, shared }),
    (data) => {
      finish(data.type === 'trace' ? data.trace : null)
    },
    () => finish(null)
  )
  timer = setTimeout(() => finish(null), TRACE_TIMEOUT_MS)
  return {
    sendInput: () => {},
    stop() {
      clearTimeout(timer)
      run.stop()
    }
  }
}
