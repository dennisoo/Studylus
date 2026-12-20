import type { CoachText } from './coach'
import type { HelpLinkRef } from './topic'

export type EditorMode = 'learn' | 'exam'
export type ExerciseKind = 'exercise' | 'card' | 'puzzle'
export const PUZZLE_DIFFICULTIES = ['easy', 'medium', 'hard'] as const
export type PuzzleDifficulty = (typeof PUZZLE_DIFFICULTIES)[number]
export const PUZZLE_CATEGORIES = ['text', 'lists', 'numbers', 'grids', 'simulation', 'search'] as const
export type PuzzleCategory = (typeof PUZZLE_CATEGORIES)[number]
/** What the puzzle list shows. Left out: everything. */
export interface PuzzleFilter {
  category?: PuzzleCategory | undefined
  difficulty?: PuzzleDifficulty | undefined
}
/** function: the tests call a function. program: the tests run the whole file and compare what it prints. */
export type ExerciseForm = 'function' | 'program'
/** write: start from a skeleton. fix: the starter code is broken and has to be repaired. */
export type ExerciseTask = 'write' | 'fix'

export interface ExerciseConstraints {
  forbiddenCalls?: string[]
  forbiddenMethods?: string[]
  forbidReverseSlice?: boolean
  /** Python only. Modules including everything below them: "sklearn" also covers sklearn.metrics. */
  forbiddenImports?: string[]
  requireRecursion?: string
  /** Lean only. These definitions must walk with a fold: no `match`, no pattern arms and no call of themselves. */
  foldOnly?: string[]
}

export interface ExerciseExample {
  expression: string
  expected: string
}

/** One input of the task: a parameter of the function, or for a program one line read from the keyboard. */
export interface ExerciseInput {
  name: string
  /** Written in the exercise's language: Python `list[int]`, JavaScript in TypeScript notation `number[]`. */
  type: string
  /** A value it could have, written as code: `[3, 1, 2]`. */
  example: string
}

export interface ExerciseMistake {
  label: string
  code: string
  /** The coach rule that has to recognize this mistake. */
  rule: string
  /** Explanation for the rule "known-mistake"; `line` is the line in `code` to mark. */
  note?: { line: number; i18n: Record<string, CoachText> }
}

export interface ExerciseLocalizedText {
  topic: string
  title: string
  updatedNote?: string
}

export interface ExerciseMeta {
  id: string
  area: string
  language: string
  kind: ExerciseKind
  mode: EditorMode
  form?: ExerciseForm
  task?: ExerciseTask
  paths: string[]
  deck?: string
  /** Puzzles only, and every puzzle has both. */
  difficulty?: PuzzleDifficulty
  category?: PuzzleCategory
  constraints?: ExerciseConstraints
  /** How to call the function with a graph the learner builds. {start} and {goal} become nodes: "visit_order(graph, {start})" */
  graphCall?: string
  helpLink?: HelpLinkRef
  packages?: string[]
  contentVersion?: number
  languageVersion?: string
  pythonVersion?: string
  sources: string[]
  status: 'draft' | 'reviewed'
  i18n: Record<string, ExerciseLocalizedText>
  examples: ExerciseExample[]
  /** Shown above the examples, in exam mode too: they belong to the task, not to the help. */
  inputs?: ExerciseInput[]
  commonMistakes: ExerciseMistake[]
  /** Library functions that are an especially good solution. */
  idioms: string[]
  /** Other correct solutions, used to check that tests and coach accept them. */
  alternatives: string[]
}

/** A file next to the main file. Read-only files are shown but never changed or saved. */
export interface ExerciseFile {
  name: string
  readOnly: boolean
}

export interface Exercise extends ExerciseMeta {
  taskMarkdownByLocale: Record<string, string>
  starterCode: string
  solutionCode: string
  testsCode: string
  /** Files besides the main file, in tab order. Empty for an exercise with one file. */
  extraFiles: ExerciseFile[]
  /** Every extra file by name as the learner gets it. */
  starterFiles: Record<string, string>
  /** Every extra file by name in the model solution. Read-only files are the same as in starterFiles. */
  solutionFiles: Record<string, string>
}

/** The extra files to run: read-only files always from the exercise, editable ones from the learner. */
export function filesToRun(exercise: Exercise, edited: Readonly<Record<string, string>> | undefined): Record<string, string> {
  const files: Record<string, string> = {}
  for (const { name, readOnly } of exercise.extraFiles) {
    files[name] = (readOnly ? undefined : edited?.[name]) ?? exercise.starterFiles[name]!
  }
  return files
}

export interface TestCaseResult {
  name: string
  passed: boolean
  expected?: string
  actual?: string
  error?: string
  /** expected and actual are printed text, not Python values. */
  output?: boolean
}

export interface TestRunResult {
  passed: boolean
  cases: TestCaseResult[]
  error?: string
}

export function resolveExerciseText(
  exercise: Exercise,
  locale: string
): { topic: string; title: string; taskMarkdown: string; updatedNote?: string } {
  const localized = exercise.i18n[locale] ?? exercise.i18n.en
  if (!localized) {
    throw new Error(`Exercise ${exercise.id} is missing i18n text`)
  }
  const taskMarkdown = exercise.taskMarkdownByLocale[locale] ?? exercise.taskMarkdownByLocale.en
  if (taskMarkdown === undefined) {
    throw new Error(`Exercise ${exercise.id} is missing task markdown`)
  }
  return {
    topic: localized.topic,
    title: localized.title,
    taskMarkdown,
    ...(localized.updatedNote !== undefined ? { updatedNote: localized.updatedNote } : {})
  }
}
