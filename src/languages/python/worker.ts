import { loadPyodide } from 'pyodide'
import type { CoachFinding } from '../../shared/coach'
import type { TestRunResult } from '../../shared/exercise'
import type { Trace } from '../../shared/trace'
import {
  countersOf,
  INPUT_LENGTH,
  inputBytesOf,
  PENDING_OUTPUT,
  type RunMessage,
  type WorkerMessage
} from './channel'
import coach from './coach.py?raw'
import extraFiles from './extra_files.py?raw'
import findEndlessLoop from './find_endless_loop.py?raw'
import importPackages from './import_packages.py?raw'
import plots from './plots.py?raw'
import runMain from './run_main.py?raw'
import runTests from './run_tests.py?raw'
import recordTrace from './trace.py?raw'

const MAX_PENDING_OUTPUT = 200

const post = (message: WorkerMessage) => self.postMessage(message)

// Loading starts right away, so that Python is ready before the user clicks "run".
// In development Pyodide serves cached optional wheels from Vite middleware at /pyodide-packages/.
const loading = loadPyodide(
  import.meta.env.DEV
    ? { packageBaseUrl: new URL('/pyodide-packages/', self.location.origin).href }
    : { indexURL: '/pyodide/' }
)

self.onmessage = async ({ data }: MessageEvent<RunMessage>) => {
  const counters = countersOf(data.shared)

  const sendOutput = (message: Extract<WorkerMessage, { type: 'output' | 'image' }>) => {
    // Wait for the page if it falls behind, otherwise endless printing would flood it.
    let pending = Atomics.add(counters, PENDING_OUTPUT, 1) + 1
    while (pending > MAX_PENDING_OUTPUT) {
      Atomics.wait(counters, PENDING_OUTPUT, pending)
      pending = Atomics.load(counters, PENDING_OUTPUT)
    }
    post(message)
  }

  const sendText = (text: string) => {
    if (text) sendOutput({ type: 'output', text })
  }

  const outputStream = () => {
    const decoder = new TextDecoder()
    return {
      write(bytes: Uint8Array) {
        sendText(decoder.decode(bytes, { stream: true }))
        return bytes.length
      }
    }
  }

  const silentStream = {
    write(bytes: Uint8Array) {
      return bytes.length
    }
  }

  const readLine = () => {
    Atomics.store(counters, INPUT_LENGTH, -1)
    post({ type: 'input' })
    Atomics.wait(counters, INPUT_LENGTH, -1)
    // TextDecoder does not accept shared memory, slice() copies it.
    const line = inputBytesOf(data.shared).slice(0, Atomics.load(counters, INPUT_LENGTH))
    return new TextDecoder().decode(line) + '\n'
  }

  const postFindings = (json: string) => post({ type: 'coach', findings: JSON.parse(json) as CoachFinding[] })

  try {
    const pyodide = await loading
    // Before the packages: a module of the exercise must not be taken for a package.
    pyodide.runPython(extraFiles)
    const files = data.files ?? {}
    pyodide.globals.get('set_extra_files')(
      JSON.stringify({
        files,
        editable: data.kind === 'test' || data.kind === 'endless-loop' ? data.editableFiles : undefined,
        solution: data.kind === 'test' ? data.solutionFiles : undefined
      })
    )
    const packages = [...new Set((data.packages ?? []).map((pkg) => pkg.trim()).filter(Boolean))]
    if (packages.length > 0) {
      post({ type: 'loading-packages', packages })
      await pyodide.loadPackage(packages, { messageCallback: () => {}, errorCallback: () => {} })
      pyodide.registerJsModule('studylus_page', {
        show_plot: (png: Uint8Array<ArrayBuffer>) => {
          if (data.kind === 'run') sendOutput({ type: 'image', png })
        }
      })
      pyodide.FS.writeFile('studylus_plots.py', plots)
      pyodide.runPython('import os; os.environ["MPLBACKEND"] = "module://studylus_plots"')
      pyodide.runPython(importPackages)
      const pythonFiles = (named: Record<string, string> = {}) =>
        Object.entries(named).flatMap(([name, text]) => (name.endsWith('.py') ? [text] : []))
      const sources = [
        data.code,
        'tests' in data ? data.tests : '',
        'solution' in data ? data.solution : '',
        ...pythonFiles(files),
        ...pythonFiles(data.kind === 'test' ? data.solutionFiles : undefined)
      ]
      for (const source of sources) pyodide.globals.get('import_packages')(source)
      post({ type: 'packages-ready' })
    }
    post({ type: 'ready' })
    pyodide.FS.writeFile('main.py', data.code)

    if (data.kind === 'run') {
      pyodide.setStdout(outputStream())
      pyodide.setStderr(outputStream())
      pyodide.setStdin({ stdin: readLine })
      // The async variant lets asyncio.run() work.
      await pyodide.runPythonAsync(runMain)
    } else {
      pyodide.setStdout(silentStream)
      pyodide.setStderr(silentStream)
      pyodide.setStdin({ stdin: () => undefined })
      pyodide.FS.writeFile('tests.py', data.tests)
      if (data.kind === 'trace') {
        pyodide.runPython(recordTrace)
        pyodide.globals.get('record')(
          (json: string) => post({ type: 'trace', trace: JSON.parse(json) as Trace }),
          data.target ?? undefined
        )
      } else {
        pyodide.runPython(runTests)
        if (data.kind === 'endless-loop') {
          pyodide.runPython(findEndlessLoop)
          pyodide.globals.get('find_endless_loop')(postFindings)
        } else {
          pyodide.FS.writeFile('constraints.json', JSON.stringify(data.constraints ?? {}))
          post({ type: 'test-result', result: JSON.parse(pyodide.runPython('run_tests()')) as TestRunResult })
          pyodide.FS.writeFile('solution.py', data.solution)
          pyodide.FS.writeFile('coach.json', JSON.stringify(data.coach))
          pyodide.runPython(coach)
          postFindings(pyodide.runPython('json.dumps(coach())'))
        }
      }
    }
  } catch (error) {
    if (data.kind === 'run') {
      // Python errors are handled in run_main.py, this is Pyodide itself failing.
      sendText(`\nPython exited unexpectedly: ${String(error)}\n`)
    } else if (data.kind === 'test') {
      // The page ignores this if the result is already there and only the coach has failed.
      post({
        type: 'test-result',
        result: { passed: false, cases: [], error: `Could not run tests: ${String(error)}` }
      })
    }
  }
  post({ type: 'end' })
}
