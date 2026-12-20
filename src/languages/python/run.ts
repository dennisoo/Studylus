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
} from './channel'
import type { ExtraFiles, TestableExercise } from '../runtime'
import { addLintFindings } from './lint'

export interface RunHandlers {
  onLoadingPackages?(packages: string[]): void
  onPackagesReady?(): void
  onOutput(text: string): void
  /** The program shows a picture, e.g. a plot. */
  onImage?(png: Uint8Array<ArrayBuffer>): void
  /** Python waits for a line, answer with sendInput(). */
  onInputRequest(): void
  /** The program has ended by itself. Not called after stop(). */
  onEnd(): void
}

export interface TestRunHandlers {
  onLoadingPackages?(packages: string[]): void
  onPackagesReady?(): void
  onResult(result: TestRunResult): void
  /** Remarks of the coach, empty if no rule applies. Comes after the result. */
  onCoach(findings: CoachFinding[]): void
  /** The test run has ended by itself (or timed out). Not called after manual stop(). */
  onEnd(): void
}

export interface TraceHandlers {
  onLoadingPackages?(packages: string[]): void
  onPackagesReady?(): void
  /** null: the recording failed or took too long. Not called after stop(). */
  onTrace(trace: Trace | null): void
}

export interface Run {
  sendInput(line: string): void
  stop(): void
}

const createWorker = () => new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })

// Every run gets a fresh worker, so nothing is left over from the previous run.
// The next one already loads in the background, because that takes a moment.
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
    if (data.type === 'output' || data.type === 'image') {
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

/** `{ files }` for the message of a run, nothing if the exercise has one file. */
const filesField = (files: ExtraFiles | undefined) => (files && Object.keys(files).length > 0 ? { files: { ...files } } : {})

export function runPython(
  code: string,
  handlers: RunHandlers,
  packages?: readonly string[],
  files?: ExtraFiles
): Run {
  const pkgList = packages?.length ? [...packages] : undefined
  return launchWorker(
    (shared) => ({ kind: 'run', code, ...filesField(files), ...(pkgList ? { packages: pkgList } : {}), shared }),
    (data, stop) => {
      switch (data.type) {
        case 'loading-packages':
          handlers.onLoadingPackages?.(data.packages)
          break
        case 'packages-ready':
          handlers.onPackagesReady?.()
          break
        case 'ready':
          break
        case 'output':
          handlers.onOutput(data.text)
          break
        case 'image':
          handlers.onImage?.(data.png)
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
      handlers.onOutput(`\nPython exited unexpectedly: ${message}\n`)
      handlers.onEnd()
    }
  )
}

// These count from the "ready" message: a fresh worker first needs a few seconds to load Python.
const TEST_TIMEOUT_MS = 5_000
const COACH_TIMEOUT_MS = 5_000
const ENDLESS_LOOP_TIMEOUT_MS = 15_000
const TRACE_TIMEOUT_MS = 15_000
// Loading Python alone, generous for slow or busy computers: a normal start is not slowed down by it.
const PYTHON_LOAD_TIMEOUT_MS = 30_000
// Loading and the first import of scikit-learn take about 10 s on a fast computer.
const PACKAGE_LOAD_TIMEOUT_MS = 90_000

export function runPythonTests(
  code: string,
  exercise: TestableExercise,
  handlers: TestRunHandlers,
  files?: ExtraFiles
): Run {
  let finished = false
  let result: TestRunResult | undefined
  let activeRun: Run | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  let phase: 'test' | 'coach' | 'endless-loop' = 'test'
  const pkgList = exercise.packages?.length ? [...exercise.packages] : undefined
  // The coach and Ruff only look at the files the learner can change.
  const readOnly = new Set(exercise.extraFiles?.filter((file) => file.readOnly).map((file) => file.name))
  const editable = Object.keys(files ?? {}).filter((name) => !readOnly.has(name))
  const editableFiles = editable.length > 0 || readOnly.size > 0 ? { editableFiles: editable } : {}
  const editableSources = Object.fromEntries(
    editable.filter((name) => name.endsWith('.py')).map((name) => [name, files![name]!])
  )

  const setTimer = (onTimeout: () => void, ms: number) => {
    clearTimeout(timer)
    timer = setTimeout(onTimeout, ms)
  }

  const report = (next: TestRunResult) => {
    if (result) {
      // The tests are done, so this is an error of the coach itself.
      console.error(next.error)
      return
    }
    result = next
    handlers.onResult(next)
  }

  const finish = async (findings: CoachFinding[]) => {
    clearTimeout(timer)
    activeRun?.stop()
    const all = await addLintFindings(code, result?.passed ?? false, findings, editableSources).catch((error) => {
      console.error('Ruff failed', error)
      return findings
    })
    // stop() may have been called in the meantime.
    if (finished) return
    finished = true
    handlers.onCoach(all)
    handlers.onEnd()
  }

  // Python did not even start: there is no code of the user to look for an endless loop in.
  const onLoadTimeout = () => {
    activeRun?.stop()
    report({ passed: false, cases: [], error: 'Python took too long to start. Please try again.' })
    void finish([])
  }

  const onTestTimeout = () => {
    activeRun?.stop()
    report({ passed: false, cases: [], error: 'Time limit exceeded (possible infinite loop).' })
    phase = 'endless-loop'
    activeRun = launch((shared) => ({
      kind: 'endless-loop',
      code,
      ...filesField(files),
      ...editableFiles,
      tests: exercise.testsCode,
      ...(pkgList ? { packages: pkgList } : {}),
      shared
    }))
    setTimer(() => void finish([]), pkgList ? PACKAGE_LOAD_TIMEOUT_MS : PYTHON_LOAD_TIMEOUT_MS)
  }

  const launch = (buildMessage: (shared: SharedArrayBuffer) => RunMessage) =>
    launchWorker(
      buildMessage,
      (data) => {
        if (data.type === 'loading-packages') {
          handlers.onLoadingPackages?.(data.packages)
        } else if (data.type === 'packages-ready') {
          handlers.onPackagesReady?.()
        } else if (data.type === 'ready') {
          if (phase === 'test') {
            setTimer(onTestTimeout, TEST_TIMEOUT_MS)
          } else if (phase === 'endless-loop') {
            setTimer(() => void finish([]), ENDLESS_LOOP_TIMEOUT_MS)
          }
        } else if (data.type === 'test-result') {
          phase = 'coach'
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
    ...(exercise.solutionFiles && Object.keys(exercise.solutionFiles).length > 0
      ? { solutionFiles: { ...exercise.solutionFiles } }
      : {}),
    ...editableFiles,
    tests: exercise.testsCode,
    solution: exercise.solutionCode,
    coach: { mistakes: exercise.commonMistakes, idioms: exercise.idioms },
    constraints: exercise.constraints ?? {},
    ...(pkgList ? { packages: pkgList } : {}),
    shared
  }))

  setTimer(onLoadTimeout, pkgList ? PACKAGE_LOAD_TIMEOUT_MS : PYTHON_LOAD_TIMEOUT_MS)

  return {
    sendInput: () => {},
    stop() {
      finished = true
      clearTimeout(timer)
      activeRun?.stop()
    }
  }
}

export function tracePython(
  code: string,
  tests: string,
  target: string | null,
  handlers: TraceHandlers,
  packages?: readonly string[],
  files?: ExtraFiles
): Run {
  const pkgList = packages?.length ? [...packages] : undefined
  let timer: ReturnType<typeof setTimeout>
  const finish = (trace: Trace | null) => {
    clearTimeout(timer)
    run.stop()
    handlers.onTrace(trace)
  }
  const run = launchWorker(
    (shared) => ({
      kind: 'trace',
      code,
      ...filesField(files),
      tests,
      target,
      ...(pkgList ? { packages: pkgList } : {}),
      shared
    }),
    (data) => {
      if (data.type === 'loading-packages') {
        handlers.onLoadingPackages?.(data.packages)
        return
      }
      if (data.type === 'packages-ready') {
        handlers.onPackagesReady?.()
        return
      }
      if (data.type === 'ready') {
        clearTimeout(timer)
        timer = setTimeout(() => finish(null), TRACE_TIMEOUT_MS)
        return
      }
      // "end" without a trace before it: the recording itself has failed.
      finish(data.type === 'trace' ? data.trace : null)
    },
    () => finish(null)
  )
  timer = setTimeout(() => finish(null), pkgList ? PACKAGE_LOAD_TIMEOUT_MS : PYTHON_LOAD_TIMEOUT_MS)
  return {
    sendInput: () => {},
    stop() {
      clearTimeout(timer)
      run.stop()
    }
  }
}
