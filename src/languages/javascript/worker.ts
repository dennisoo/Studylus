import wasmUrl from '@jitl/quickjs-wasmfile-release-sync/wasm?url'
import {
  countersOf,
  INPUT_LENGTH,
  inputBytesOf,
  PENDING_OUTPUT,
  type RunMessage,
  type WorkerMessage
} from '../channel'
import { analyzeJsCode, findJsEndlessLoop } from './coach'
import { formatJsRuntimeStack, loadQuickJSModule, runJsProgramSync } from './quickjs'
import { runJsTestsInternal } from './test_runner'
import { recordJsTrace } from './trace'

const MAX_PENDING_OUTPUT = 200
const RUN_TIMEOUT_MS = 600_000

const post = (message: WorkerMessage) => self.postMessage(message)

// Preload QuickJS WASM right away so JavaScript runs without delay.
const loading = loadQuickJSModule(new URL(wasmUrl, self.location.href).href)

self.onmessage = async ({ data }: MessageEvent<RunMessage>) => {
  const counters = countersOf(data.shared)

  const sendOutput = (text: string) => {
    if (!text) return
    let pending = Atomics.add(counters, PENDING_OUTPUT, 1) + 1
    while (pending > MAX_PENDING_OUTPUT) {
      Atomics.wait(counters, PENDING_OUTPUT, pending)
      pending = Atomics.load(counters, PENDING_OUTPUT)
    }
    post({ type: 'output', text })
  }

  const readLine = () => {
    Atomics.store(counters, INPUT_LENGTH, -1)
    post({ type: 'input' })
    Atomics.wait(counters, INPUT_LENGTH, -1)
    const line = inputBytesOf(data.shared).slice(0, Atomics.load(counters, INPUT_LENGTH))
    return new TextDecoder().decode(line)
  }

  try {
    const qjs = await loading
    if (data.kind === 'run') {
      const outcome = runJsProgramSync(qjs, data.code, {
        timeoutMs: RUN_TIMEOUT_MS,
        onOutput: sendOutput,
        readLine
      }, data.files)
      if (outcome.error) {
        sendOutput(formatJsRuntimeStack(outcome.error))
      }
    } else if (data.kind === 'trace') {
      const trace = recordJsTrace(qjs, data.code, data.tests, data.target, undefined, data.files)
      post({ type: 'trace', trace })
    } else if (data.kind === 'endless-loop') {
      post({ type: 'coach', findings: findJsEndlessLoop(qjs, data.code, data.tests, undefined, data.files) })
    } else {
      const run = runJsTestsInternal(qjs, data.code, data.tests, data.constraints, undefined, data.files, data.editableFiles)
      post({ type: 'test-result', result: run.result })
      const findings = analyzeJsCode(qjs, data.code, {
        testsCode: data.tests,
        solutionCode: data.solution,
        commonMistakes: data.coach.mistakes,
        idioms: data.coach.idioms,
        constraints: data.constraints
      }, data.files, data.editableFiles)
      post({ type: 'coach', findings })
    }
  } catch (error) {
    if (data.kind === 'run') {
      sendOutput(`\nJavaScript exited unexpectedly: ${String(error)}\n`)
    } else if (data.kind === 'test') {
      post({
        type: 'test-result',
        result: { passed: false, cases: [], error: `Could not run tests: ${String(error)}` }
      })
    }
  }
  post({ type: 'end' })
}
