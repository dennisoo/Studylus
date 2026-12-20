import type { CoachFinding } from './coach'
import type { EditorMode } from './exercise'
import type { LearningProgress } from './progress'
import type { Topic } from './topic'

/** Worst to best. F only means: tried, not passed yet. */
export const RANKS = ['F', 'D', 'C', 'B', 'A', 'S', 'SS'] as const
export type Rank = (typeof RANKS)[number]

export const RANK_XP: Record<Rank, number> = { F: 0, D: 20, C: 30, B: 45, A: 60, S: 80, SS: 100 }

/**
 * Data structures from one bit to a neuron. A topic is worth about 350 XP: Byte after the first one, List after
 * Complete Beginner and a bit more. Mock exams earn XP again and again, so the upper levels are far apart.
 */
export const LEVELS = [
  { id: 'bit', from: 0 },
  { id: 'byte', from: 300 },
  { id: 'list', from: 2000 },
  { id: 'tree', from: 6000 },
  { id: 'graph', from: 15000 },
  { id: 'neuron', from: 30000 }
] as const
export type LevelId = (typeof LEVELS)[number]['id']

/** Learning days that reach the weekly goal. */
export const DEFAULT_WEEKLY_GOAL = 4
export const weeklyGoal = (progress: LearningProgress) => progress.profile?.weeklyGoal ?? DEFAULT_WEEKLY_GOAL

/** Taste, not a mistake: these coach remarks never cost a rank. */
const STYLE_RULES = new Set([
  'index-loop',
  'direct-loop',
  'F401',
  'F841',
  'E711',
  'js-var',
  'js-unused-var',
  'unused-variable'
])

export const costsRank = (findings: readonly CoachFinding[]): boolean =>
  findings.some(({ mark, rule }) => mark !== '!!' && mark !== '!' && !STYLE_RULES.has(rule))

export const isRank = (value: unknown): value is Rank => RANKS.includes(value as Rank)

export const betterRank = (a: Rank | undefined, b: Rank): Rank =>
  a !== undefined && RANKS.indexOf(a) >= RANKS.indexOf(b) ? a : b

/** The rank of a passed exercise. Only Prove can reach SS. */
export function rankFor(mode: EditorMode, slips: number): Rank {
  const best = mode === 'exam' ? RANKS.indexOf('SS') : RANKS.indexOf('S')
  return RANKS[Math.max(best - slips, RANKS.indexOf('D'))]!
}

export const totalXp = (progress: LearningProgress): number =>
  Object.values(progress.items).reduce((sum, item) => sum + (item.rank ? RANK_XP[item.rank] : 0), progress.examXp ?? 0)

export function levelOf(xp: number) {
  const index = LEVELS.findLastIndex((level) => xp >= level.from)
  const next = LEVELS[index + 1]
  const { id, from } = LEVELS[index]!
  return { index, id, next, share: next ? (xp - from) / (next.from - from) : 1 }
}

/** How often each rank was reached. */
export function countRanks(progress: LearningProgress): Record<Rank, number> {
  const counts: Record<Rank, number> = { F: 0, D: 0, C: 0, B: 0, A: 0, S: 0, SS: 0 }
  for (const { rank } of Object.values(progress.items)) if (rank) counts[rank] += 1
  return counts
}

/** The rank to show for an exercise: the best one, or F after a try that has not worked out yet. */
export function shownRank(progress: LearningProgress, itemId: string): Rank | undefined {
  const item = progress.items[itemId]
  return item?.rank ?? (item && !item.completed && item.slips ? 'F' : undefined)
}

/** A topic is proven with one Prove exercise, so its rank is the best of them. */
export function topicRank(topic: Topic, progress: LearningProgress): Rank | undefined {
  return topic.prove
    .map(({ id }) => progress.items[id]?.rank)
    .reduce<Rank | undefined>((best, rank) => (rank ? betterRank(best, rank) : best), undefined)
}

const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`

/** Local calendar day as YYYY-MM-DD, the key of the study time. */
export const studyDayKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

/** Seconds spent in the app on each day, Monday to Sunday of the current week. */
export function studyWeek(progress: LearningProgress, now = new Date()): number[] {
  const monday = now.getDate() - ((now.getDay() + 6) % 7)
  return Array.from(
    { length: 7 },
    (_, i) => progress.studySeconds?.[studyDayKey(new Date(now.getFullYear(), now.getMonth(), monday + i))] ?? 0
  )
}

/** Monday to Sunday of the current week: was anything finished or reviewed that day? */
export function learningWeek(progress: LearningProgress, now = new Date()): boolean[] {
  const stamps = [
    ...Object.values(progress.items).flatMap((item) => [
      item.completedAt,
      ...(item.solutions ?? []).map((solution) => solution.savedAt)
    ]),
    ...Object.values(progress.reviews).map((review) => review.lastReviewedAt)
  ]
  const days = new Set(stamps.filter((stamp) => stamp !== undefined).map((stamp) => dayKey(new Date(stamp))))
  const monday = now.getDate() - ((now.getDay() + 6) % 7)
  return Array.from({ length: 7 }, (_, i) => days.has(dayKey(new Date(now.getFullYear(), now.getMonth(), monday + i))))
}

/**
 * The numbers of the profile. `kindOf` is the content lookup: ids it does not know (removed content, lessons,
 * predictions, topic reviews) count for nothing. `solved` are graded exercises only, puzzles are counted apart.
 * `last` is the ranked exercise or puzzle with the newest first completion.
 */
export function profileStats(
  progress: LearningProgress,
  kindOf: (id: string) => 'exercise' | 'card' | 'puzzle' | undefined
): { solved: number; cards: number; puzzles: number; last?: { id: string; rank: Rank } } {
  const stats: ReturnType<typeof profileStats> = { solved: 0, cards: 0, puzzles: 0 }
  let newest = ''
  for (const [id, item] of Object.entries(progress.items)) {
    const kind = kindOf(id)
    if (!item.completed || !kind || kind === 'card') continue
    if (kind === 'puzzle') stats.puzzles += 1
    else stats.solved += 1
    if (item.rank && item.completedAt && item.completedAt > newest) {
      newest = item.completedAt
      stats.last = { id, rank: item.rank }
    }
  }
  stats.cards = Object.keys(progress.reviews).filter((id) => kindOf(id) === 'card').length
  return stats
}
