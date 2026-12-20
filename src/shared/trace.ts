/** A simple value as text, or a reference to an object of the same step. */
export type TraceValue = { text: string; ref?: undefined } | { ref: number; text?: undefined }

export interface TraceObject {
  id: number
  type: string
  items?: TraceValue[]
  ordered?: boolean
  pairs?: [TraceValue, TraceValue][]
  attributes?: [string, TraceValue][]
  /** Number of entries left out because the object is too long. */
  more?: number
}

export interface TraceStep {
  /** "line": the line runs next. "return": the function returns. "end": the program is done. */
  event: 'line' | 'return' | 'end'
  line: number
  /** File the line belongs to. Missing: the main file. */
  file?: string
  output: string
  returned?: TraceValue
  stack: { name: string; line?: number; file?: string; variables: [string, TraceValue][] }[]
  objects: TraceObject[]
}

export interface Trace {
  steps: TraceStep[]
  /** Recording stopped because the run was too long. */
  truncated: boolean
  error?: string
}
