import type { CoachFinding } from './coach'
import type { EditorMode, TestRunResult } from './exercise'

export type CardRating = 'solid' | 'works-but' | 'again'

export interface ReviewState {
  rating: CardRating
  repetitions: number
  intervalDays: number
  ease: number
  nextReviewAt: string
  lastReviewedAt: string
  mode: EditorMode
  lastExerciseId?: string
}

export const AGAIN_DELAY_MINUTES = 10
export const DEFAULT_EASE = 2.3
export const MIN_EASE = 1.3
export const MAX_EASE = 2.6
export const MAX_INTERVAL_DAYS = 180

const MS_PER_MINUTE = 60_000
const MS_PER_DAY = 86_400_000

function round2(value: number): number {
  return Number(value.toFixed(2))
}

/**
 * Classifies a flashcard attempt based on test pass/fail and coach remarks.
 */
export function gradeCardReview(result: TestRunResult, findings: readonly CoachFinding[]): CardRating {
  if (!result.passed) return 'again'
  if (findings.some((finding) => finding.mark === '?!' || finding.mark === '?' || finding.mark === '??')) {
    return 'works-but'
  }
  return 'solid'
}

/** Cards seen before that come back now. New ones do not count: nobody has put them off. */
export const countDueReviews = (cardIds: readonly string[], reviews: Readonly<Record<string, ReviewState>>): number =>
  cardIds.filter((id) => reviews[id] && isReviewDue(reviews[id])).length

/**
 * Schedules the next spaced-repetition review for a card or topic.
 * Learn-mode passes schedule shorter intervals because editor aids were enabled.
 */
export function scheduleReview(
  prev: ReviewState | undefined,
  rating: CardRating,
  mode: EditorMode,
  nowMs = Date.now()
): ReviewState {
  const prevEase = prev?.ease ?? DEFAULT_EASE
  const lastReviewedAt = new Date(nowMs).toISOString()

  if (rating === 'again') {
    return {
      rating,
      repetitions: 0,
      intervalDays: 0,
      ease: Math.max(MIN_EASE, round2(prevEase - 0.2)),
      nextReviewAt: new Date(nowMs + AGAIN_DELAY_MINUTES * MS_PER_MINUTE).toISOString(),
      lastReviewedAt,
      mode
    }
  }

  const prevReps = prev?.repetitions ?? 0
  const repetitions = prevReps + 1

  let baseInterval: number
  let ease: number
  if (rating === 'works-but') {
    baseInterval = prev && prev.repetitions > 0 ? Math.max(1, Math.round(prev.intervalDays * 1.3)) : 1
    ease = Math.max(MIN_EASE, round2(prevEase - 0.05))
  } else {
    if (repetitions === 1) {
      baseInterval = 2
    } else if (repetitions === 2) {
      baseInterval = 6
    } else {
      baseInterval = Math.min(MAX_INTERVAL_DAYS, Math.round(Math.max(1, prev?.intervalDays ?? 1) * prevEase))
    }
    ease = Math.min(MAX_EASE, round2(prevEase + 0.1))
  }

  const intervalDays = mode === 'learn' ? Math.max(0.5, round2(baseInterval * 0.5)) : baseInterval

  return {
    rating,
    repetitions,
    intervalDays,
    ease,
    nextReviewAt: new Date(nowMs + intervalDays * MS_PER_DAY).toISOString(),
    lastReviewedAt,
    mode
  }
}

export function isReviewDue(state: ReviewState | undefined, nowMs = Date.now()): boolean {
  if (!state) return true
  return Date.parse(state.nextReviewAt) <= nowMs
}

export function daysUntilReview(state: ReviewState, nowMs = Date.now()): number {
  const remainingMs = Date.parse(state.nextReviewAt) - nowMs
  if (remainingMs <= 0) return 0
  return Math.max(1, Math.ceil(remainingMs / MS_PER_DAY))
}

/**
 * Builds the due review queue: overdue reviewed cards (oldest due first), followed by new cards.
 */
export function buildDueQueue(
  cardIds: readonly string[],
  reviews: Record<string, ReviewState>,
  nowMs = Date.now()
): string[] {
  const dueReviewed: { id: string; dueAt: number }[] = []
  const unreviewed: string[] = []

  for (const id of cardIds) {
    const state = reviews[id]
    if (!state) {
      unreviewed.push(id)
    } else if (isReviewDue(state, nowMs)) {
      dueReviewed.push({ id, dueAt: Date.parse(state.nextReviewAt) })
    }
  }

  dueReviewed.sort((a, b) => a.dueAt - b.dueAt)
  return [...dueReviewed.map((entry) => entry.id), ...unreviewed]
}
