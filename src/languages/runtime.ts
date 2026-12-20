import type { Extension } from '@codemirror/state'
import type { Exercise } from '../shared/exercise'
import type { Neighbors } from '../shared/graph'
import { MAX_INPUT_CHARS } from './channel'
import { javascriptEditor } from './javascript/editor'
import { lintJavaScript } from './javascript/lint'
import { runJavaScript, runJavaScriptTests, traceJavaScript } from './javascript/run'
import { leanEditor } from './lean/editor'
import { leanSetup, lintLean, runLean, runLeanTests } from './lean/run'
import { pythonEditor } from './python/editor'
import { lintPython } from './python/lint'
import {
  type Run,
  type RunHandlers,
  runPython,
  runPythonTests,
  type TestRunHandlers,
  type TraceHandlers,
  tracePython
} from './python/run'

export type { Run, RunHandlers, TestRunHandlers, TraceHandlers }

/** Rows and columns start at 1, columns count UTF-16 units. */
export interface LintIssue {
  severity: 'error' | 'warning'
  message: string
  from: { row: number; column: number }
  to: { row: number; column: number }
}

export type TestableExercise = Pick<
  Exercise,
  'testsCode' | 'solutionCode' | 'commonMistakes' | 'idioms' | 'constraints' | 'packages'
> &
  Partial<Pick<Exercise, 'solutionFiles' | 'extraFiles'>>

/**
 * Files next to the main file by name, e.g. { "shapes.py": "..." }, all in one folder.
 * Missing or empty: the exercise has one file and everything works as before.
 */
export type ExtraFiles = Readonly<Record<string, string>>

/** For a language the learner installs on their computer, see NEW_LANGUAGE.md. */
export interface LanguageSetup {
  /** e.g. "Lean 4.27.0" */
  readonly name: string
  /** null: cannot be checked here, e.g. outside the desktop app. commands install the missing parts by hand. */
  status(): Promise<{ ready: boolean; commands: string[] } | null>
  install(onLog: (text: string) => void): Promise<{ ok: boolean; error?: string }>
  cancel(): void
}

export interface LanguageRuntime {
  readonly id: string
  /** Name the learner's main code runs under, shown on its tab, e.g. main.py. */
  readonly mainFile: string
  readonly maxInputChars: number
  readonly printCallLabel: string
  readonly editorExtensions: Extension
  formatPrintExample(expression: string): string
  /** Code that creates the variable `graph` as an adjacency list. Node names only use the letters a to z. */
  formatGraph(neighbors: Neighbors): string
  run(code: string, handlers: RunHandlers, packages?: readonly string[], files?: ExtraFiles): Run
  /**
   * Runs the tests, then lets the coach review the code. files are the learner's extra files; the model solution
   * runs with exercise.solutionFiles, and so do commonMistakes and alternatives, which only replace the main file.
   * Coach findings in an extra file carry its name in `file`.
   */
  runTests(code: string, exercise: TestableExercise, handlers: TestRunHandlers, files?: ExtraFiles): Run
  /** Checks one file. name: which file the code is, default mainFile. files: the other files, mainFile included if name is not mainFile. */
  lint(code: string, name?: string, files?: ExtraFiles): Promise<LintIssue[]>
  setup?: LanguageSetup
  /** Records a test case step by step, or the program itself if target is null. */
  trace?(
    code: string,
    tests: string,
    target: string | null,
    handlers: TraceHandlers,
    packages?: readonly string[],
    files?: ExtraFiles
  ): Run
}

const quotedList = (names: readonly string[]) => `[${names.map((name) => `"${name}"`).join(', ')}]`

const PYTHON_RUNTIME: LanguageRuntime = {
  id: 'python',
  mainFile: 'main.py',
  maxInputChars: MAX_INPUT_CHARS,
  printCallLabel: 'print(...)',
  editorExtensions: pythonEditor,
  formatPrintExample: (expression) => `print(${expression})`,
  formatGraph: (neighbors) =>
    ['graph = {', ...[...neighbors].map(([node, others]) => `    "${node}": ${quotedList(others)},`), '}'].join('\n'),
  run: runPython,
  runTests: runPythonTests,
  lint: lintPython,
  trace: tracePython
}

const JAVASCRIPT_RUNTIME: LanguageRuntime = {
  id: 'javascript',
  mainFile: 'main.js',
  maxInputChars: MAX_INPUT_CHARS,
  printCallLabel: 'console.log(...)',
  editorExtensions: javascriptEditor,
  formatPrintExample: (expression) => `console.log(${expression})`,
  formatGraph: (neighbors) =>
    ['const graph = new Map([', ...[...neighbors].map(([node, others]) => `  ["${node}", ${quotedList(others)}],`), ']);'].join('\n'),
  run: runJavaScript,
  runTests: runJavaScriptTests,
  lint: lintJavaScript,
  trace: traceJavaScript
}

// No trace: Lean has no line-by-line recording.
const LEAN_RUNTIME: LanguageRuntime = {
  id: 'lean',
  mainFile: 'Main.lean',
  maxInputChars: MAX_INPUT_CHARS,
  printCallLabel: '#eval ...',
  editorExtensions: leanEditor,
  formatPrintExample: (expression) => `#eval ${expression}`,
  formatGraph: (neighbors) =>
    ['def graph : List (String × List String) := [', [...neighbors].map(([node, others]) => `  ("${node}", ${quotedList(others)})`).join(',\n'), ']'].join('\n'),
  run: runLean,
  runTests: runLeanTests,
  lint: lintLean,
  setup: leanSetup
}

export function getLanguage(id: string): LanguageRuntime {
  if (id === 'python') return PYTHON_RUNTIME
  if (id === 'javascript') return JAVASCRIPT_RUNTIME
  if (id === 'lean') return LEAN_RUNTIME
  throw new Error(`Unknown language: ${id}`)
}
