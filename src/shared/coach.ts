export type CoachMark = '!!' | '!' | '?!' | '?' | '??'

export interface CoachFinding {
  /** Key of the explanation in content/<language>/coach.<locale>.json. */
  rule: string
  mark: CoachMark
  line: number
  /** File the line belongs to. Missing: the main file. */
  file?: string
  detail?: string
  /** Name of the test case that shows the problem. */
  case?: string | null
  /** For the rule "known-mistake": index in the commonMistakes of the exercise. */
  mistake?: number
}

export interface CoachText {
  what: string
  why: string
  /** From a nudge to the way to solve it; empty for praise. */
  hints: string[]
  source?: string
}

export const isProblem = (finding: CoachFinding) => finding.mark === '?' || finding.mark === '??'
