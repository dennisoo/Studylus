import type { CoachFinding } from '../shared/coach'
import type { ExerciseConstraints, ExerciseMistake, TestRunResult } from '../shared/exercise'
import type { Trace } from '../shared/trace'

/** Messages from a language worker to the page. */
export type WorkerMessage =
  | { type: 'loading-packages'; packages: string[] }
  | { type: 'packages-ready' }
  /** The language and its packages are loaded: the code of the user starts now. */
  | { type: 'ready' }
  | { type: 'output'; text: string }
  /** A picture the program shows, as PNG. */
  | { type: 'image'; png: Uint8Array<ArrayBuffer> }
  | { type: 'input' }
  | { type: 'test-result'; result: TestRunResult }
  | { type: 'coach'; findings: CoachFinding[] }
  | { type: 'trace'; trace: Trace }
  | { type: 'end' }

/** Message that starts the one run of a language worker. */
export type RunMessage =
  | { kind: 'run'; code: string; files?: Record<string, string>; packages?: string[]; shared: SharedArrayBuffer }
  | {
      kind: 'test'
      code: string
      /** Extra files of the learner by name, next to the main file. */
      files?: Record<string, string>
      /** The same files in the model solution. */
      solutionFiles?: Record<string, string>
      /** Names of the files the learner may edit (the coach checks only these). Missing: all of files. */
      editableFiles?: string[]
      tests: string
      solution: string
      coach: { mistakes: ExerciseMistake[]; idioms: string[] }
      constraints?: ExerciseConstraints
      packages?: string[]
      shared: SharedArrayBuffer
    }
  | {
      kind: 'endless-loop'
      code: string
      files?: Record<string, string>
      editableFiles?: string[]
      tests: string
      packages?: string[]
      shared: SharedArrayBuffer
    }
  /** target: name of a test case, or null for the program itself. */
  | {
      kind: 'trace'
      code: string
      files?: Record<string, string>
      tests: string
      target: string | null
      packages?: string[]
      shared: SharedArrayBuffer
    }

// The worker blocks while synchronous user code runs, so it cannot receive messages. The page answers
// through shared memory instead: two Int32 counters, followed by the UTF-8 bytes of one input line.

/** Byte length of the input line, or -1 while the runtime waits for it. */
export const INPUT_LENGTH = 0
/** Output and image messages the page has not handled yet. */
export const PENDING_OUTPUT = 1

const HEADER_BYTES = 8
export const MAX_INPUT_CHARS = 20_000
// One UTF-16 code unit needs at most 3 bytes in UTF-8.
export const SHARED_BYTES = HEADER_BYTES + MAX_INPUT_CHARS * 3

export const countersOf = (shared: SharedArrayBuffer) => new Int32Array(shared, 0, 2)
export const inputBytesOf = (shared: SharedArrayBuffer) => new Uint8Array(shared, HEADER_BYTES)
