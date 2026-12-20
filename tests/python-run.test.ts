import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { RunMessage, WorkerMessage } from '../src/languages/channel'

// The time limits of src/languages/python/run.ts, with a fake worker and fake time.
vi.mock('../src/languages/python/lint', () => ({
  addLintFindings: async (_code: string, _passed: boolean, findings: unknown[]) => findings
}))

class FakeWorker {
  static all: FakeWorker[] = []
  onmessage: ((event: { data: WorkerMessage }) => void) | null = null
  onerror: ((event: { message: string }) => void) | null = null
  posted: RunMessage[] = []
  terminated = false
  constructor() {
    FakeWorker.all.push(this)
  }
  postMessage(message: RunMessage) {
    this.posted.push(message)
  }
  terminate() {
    this.terminated = true
  }
  emit(data: WorkerMessage) {
    this.onmessage?.({ data })
  }
}

/** The worker that got the message of a run, e.g. 'test' or 'endless-loop'. */
const workerFor = (kind: RunMessage['kind']) => FakeWorker.all.find((worker) => worker.posted[0]?.kind === kind)

const exercise = { testsCode: 'def run(mod, case): pass', solutionCode: '', commonMistakes: [], idioms: [] }

beforeEach(() => {
  FakeWorker.all = []
  vi.useFakeTimers()
  vi.stubGlobal('Worker', FakeWorker)
  vi.resetModules()
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

async function startTests() {
  const { runPythonTests } = await import('../src/languages/python/run')
  const handlers = { onResult: vi.fn(), onCoach: vi.fn(), onEnd: vi.fn() }
  runPythonTests('print(1)', exercise, handlers)
  return handlers
}

test('loading Python does not count towards the time limit of the tests', async () => {
  const handlers = await startTests()
  const worker = workerFor('test')!
  await vi.advanceTimersByTimeAsync(10_000)
  expect(handlers.onResult).not.toHaveBeenCalled()

  worker.emit({ type: 'ready' })
  await vi.advanceTimersByTimeAsync(4_000)
  worker.emit({ type: 'test-result', result: { passed: true, cases: [] } })
  worker.emit({ type: 'coach', findings: [] })
  await vi.runAllTimersAsync()

  expect(handlers.onResult).toHaveBeenCalledWith({ passed: true, cases: [] })
  expect(handlers.onEnd).toHaveBeenCalledOnce()
})

test('an endless loop is still found 5 s after Python has loaded', async () => {
  const handlers = await startTests()
  workerFor('test')!.emit({ type: 'ready' })
  await vi.advanceTimersByTimeAsync(5_000)

  expect(workerFor('test')!.terminated).toBe(true)
  expect(handlers.onResult).toHaveBeenCalledWith({
    passed: false,
    cases: [],
    error: 'Time limit exceeded (possible infinite loop).'
  })
  expect(workerFor('endless-loop')).toBeDefined()
})

test('Python that does not start is reported as such, without looking for an endless loop', async () => {
  const handlers = await startTests()
  await vi.advanceTimersByTimeAsync(30_000)

  expect(handlers.onResult).toHaveBeenCalledWith({
    passed: false,
    cases: [],
    error: 'Python took too long to start. Please try again.'
  })
  expect(handlers.onEnd).toHaveBeenCalledOnce()
  expect(workerFor('endless-loop')).toBeUndefined()
})

test('recording the steps counts its time limit from the moment Python has loaded', async () => {
  const { tracePython } = await import('../src/languages/python/run')
  const onTrace = vi.fn()
  tracePython('x = 1', '', null, { onTrace })
  const worker = workerFor('trace')!
  await vi.advanceTimersByTimeAsync(20_000)
  worker.emit({ type: 'ready' })
  await vi.advanceTimersByTimeAsync(10_000)
  expect(onTrace).not.toHaveBeenCalled()

  worker.emit({ type: 'trace', trace: { steps: [], truncated: false } })
  expect(onTrace).toHaveBeenCalledWith({ steps: [], truncated: false })
})

test('extra files go to the worker, and only for an exercise that has them', async () => {
  const posted = () => FakeWorker.all.flatMap((worker) => worker.posted)
  const { runPython, runPythonTests, tracePython } = await import('../src/languages/python/run')
  const handlers = { onResult: vi.fn(), onCoach: vi.fn(), onEnd: vi.fn() }
  const files = { 'orders.py': 'X = 1', 'orders.json': '[]' }
  const modelFiles = { 'orders.py': 'X = 2', 'orders.json': '[]' }
  const extraFiles = [
    { name: 'orders.py', readOnly: false },
    { name: 'orders.json', readOnly: true }
  ]
  runPythonTests('print(1)', { ...exercise, solutionFiles: modelFiles, extraFiles }, handlers, files)
  expect(posted()[0]).toMatchObject({
    kind: 'test',
    files,
    solutionFiles: modelFiles,
    editableFiles: ['orders.py']
  })
  runPythonTests('print(1)', exercise, handlers)
  expect(posted()[1]).not.toHaveProperty('files')
  expect(posted()[1]).not.toHaveProperty('editableFiles')
  runPython('print(1)', { onOutput: vi.fn(), onInputRequest: vi.fn(), onEnd: vi.fn() }, undefined, files)
  expect(posted()[2]).toMatchObject({ kind: 'run', files })
  tracePython('print(1)', '', null, { onTrace: vi.fn() }, undefined, files)
  expect(posted()[3]).toMatchObject({ kind: 'trace', files })
})
