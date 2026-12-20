import type { Exercise, PuzzleDifficulty, TestRunResult } from './exercise'
import type { LearningProgress } from './progress'
import { RANKS, type Rank } from './ranks'
import type { Topic } from './topic'

/** Planned for one hour: five tasks of about twelve minutes each. */
export const MOCK_EXAM_MINUTES = 60
export const MOCK_EXAM_TASKS = 5
/** Puzzles bring variety beside the Prove exercises of the course. Hard ones do not fit into twelve minutes. */
export const MOCK_EXAM_PUZZLES: readonly PuzzleDifficulty[] = ['easy', 'medium']
export const POINTS_PER_TASK = 20
/** Results kept in the progress, newest first. The XP of older ones stays in examXp. */
export const MAX_MOCK_EXAM_RESULTS = 20

export interface MockExamResult {
  areaId: string
  finishedAt: string
  points: number
  maxPoints: number
  timed: boolean
  xp: number
}

export interface MockExamTask {
  /** Missing for a puzzle. */
  topic?: Topic
  exercise: Exercise
}

/** The Prove exercises of an area in its own language, one file each, without the topics the area leaves out. */
export function mockExamPool(topics: readonly Topic[], language: string, skip: readonly string[] = []): MockExamTask[] {
  return topics
    .filter((topic) => !skip.includes(topic.folder))
    .flatMap((topic) =>
      topic.prove
        .filter((exercise) => exercise.language === language && exercise.extraFiles.length === 0)
        .map((exercise) => ({ topic, exercise }))
    )
}

function shuffled<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j]!, copy[i]!]
  }
  return copy
}

/**
 * One puzzle of each difficulty in MOCK_EXAM_PUZZLES, the rest Prove exercises, each from another topic while there
 * are enough topics. Missing puzzles are made up with more Prove exercises.
 */
export function pickMockExam(
  pool: readonly MockExamTask[],
  puzzles: readonly Exercise[] = [],
  count = MOCK_EXAM_TASKS,
  random = Math.random
): MockExamTask[] {
  const usable = puzzles.filter((puzzle) => puzzle.extraFiles.length === 0)
  const picked = MOCK_EXAM_PUZZLES.flatMap((difficulty) =>
    shuffled(usable.filter((puzzle) => puzzle.difficulty === difficulty), random)
      .slice(0, 1)
      .map((exercise) => ({ exercise }))
  )
  const all = shuffled(pool, random)
  const topics = new Set<string>()
  const first = all.filter(({ topic }) => topic && !topics.has(topic.id) && topics.add(topic.id))
  const rest = all.filter((task) => !first.includes(task))
  const prove = [...first, ...rest].slice(0, count - picked.length)
  // The puzzles come last, so the exam starts with the course.
  return [...prove, ...picked].slice(0, count)
}

/** Each task counts on its own, by its passed test cases: a syntax error costs only this task. */
export function taskPoints(result: TestRunResult | undefined): number {
  const cases = result?.cases ?? []
  if (cases.length === 0) return 0
  return Math.round((POINTS_PER_TASK * cases.filter((testCase) => testCase.passed).length) / cases.length)
}

/** Half a point per point without the timer, a full one with it. Every exam earns again. */
export const mockExamXp = (points: number, timed: boolean): number => (timed ? points : Math.floor(points / 2))

/** The grade as a rank. Only a full score under the timer reaches SS. */
export function mockExamRank(points: number, maxPoints: number, timed: boolean): Rank {
  const share = maxPoints > 0 ? points / maxPoints : 0
  if (share === 1) return timed ? 'SS' : 'S'
  const steps: [number, Rank][] = [[0.9, 'S'], [0.75, 'A'], [0.6, 'B'], [0.45, 'C'], [0.01, 'D']]
  return steps.find(([from]) => share >= from)?.[1] ?? RANKS[0]
}

export function recordMockExam(progress: LearningProgress, result: MockExamResult): LearningProgress {
  return {
    ...progress,
    examXp: (progress.examXp ?? 0) + result.xp,
    mockExams: [result, ...(progress.mockExams ?? [])].slice(0, MAX_MOCK_EXAM_RESULTS)
  }
}

const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0

export function isMockExamResult(value: unknown): value is MockExamResult {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Record<string, unknown>
  return (
    typeof entry.areaId === 'string' &&
    typeof entry.finishedAt === 'string' &&
    isCount(entry.points) &&
    isCount(entry.maxPoints) &&
    entry.points <= entry.maxPoints &&
    typeof entry.timed === 'boolean' &&
    isCount(entry.xp)
  )
}

/** Imported or stored exam XP and results, or nothing when they are malformed. */
export function sanitizeMockExams(examXp: unknown, results: unknown): Pick<LearningProgress, 'examXp' | 'mockExams'> {
  return {
    ...(isCount(examXp) && examXp > 0 ? { examXp } : {}),
    ...(Array.isArray(results) && results.length > 0
      ? {
          mockExams: results
            .filter(isMockExamResult)
            .slice(0, MAX_MOCK_EXAM_RESULTS)
            .map(({ areaId, finishedAt, points, maxPoints, timed, xp }) => ({ areaId, finishedAt, points, maxPoints, timed, xp }))
        }
      : {})
  }
}
