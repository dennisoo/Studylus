import { describe, expect, test } from 'vitest'
import { EXERCISES } from '../src/content/exercises'
import type { CoachFinding } from '../src/shared/coach'
import {
  clearExamSubmission,
  countSlip,
  createEmptyProgress,
  type LearningProgress,
  markItemCompleted,
  parseProgressImport,
  rateAttempt,
  recordExamSubmission,
  saveItemDraft,
  serializeProgress,
  startOver
} from '../src/shared/progress'
import { costsRank, learningWeek, LEVELS, levelOf, RANK_XP, rankFor, shownRank, studyWeek, totalXp } from '../src/shared/ranks'

const id = 'python/functions/04-clamp'
const solution = { code: 'x' }
const pass = (progress: LearningProgress) => markItemCompleted(progress, id, undefined, 1, solution)
const finding = (rule: string, mark: CoachFinding['mark']): CoachFinding => ({ rule, mark, line: 1 })

describe('ranks', () => {
  test('each slip costs one rank, down to D; only exam mode reaches SS', () => {
    expect([0, 1, 2, 3, 4, 9].map((slips) => rankFor('learn', slips))).toEqual(['S', 'A', 'B', 'C', 'D', 'D'])
    expect([0, 1, 2, 3, 4, 5, 9].map((slips) => rankFor('exam', slips))).toEqual(['SS', 'S', 'A', 'B', 'C', 'D', 'D'])
  })

  test('praise and matters of taste never cost a rank', () => {
    expect(costsRank([finding('anything', '!!'), finding('anything', '!'), finding('index-loop', '?!')])).toBe(false)
    expect(costsRank([finding('too-many-steps', '?!')])).toBe(true)
  })

  test('counts failed checks, keeps the best rank and pays only the difference', () => {
    let progress = countSlip(countSlip(saveItemDraft(createEmptyProgress(), id, 'draft'), id), id)
    expect(shownRank(progress, id)).toBe('F')
    let rated = rateAttempt(pass(progress), id, 'learn', false)
    expect(rated.rank).toBe('B')
    expect(totalXp(rated.progress)).toBe(RANK_XP.B)

    // Checking the same code again is still the same attempt.
    expect(rateAttempt(pass(rated.progress), id, 'learn', false).rank).toBe('B')

    progress = saveItemDraft(startOver(rated.progress, id), id, 'new')
    rated = rateAttempt(pass(progress), id, 'learn', true)
    expect(rated.rank).toBe('A')
    expect(totalXp(rated.progress)).toBe(RANK_XP.A)

    progress = countSlip(countSlip(countSlip(startOver(rated.progress, id), id), id), id)
    rated = rateAttempt(pass(progress), id, 'learn', false)
    expect(rated.rank).toBe('C')
    expect(rated.progress.items[id]!.rank).toBe('A')
  })

  test('a failed exam counts until it is passed, and giving up halfway does not wipe the slips', () => {
    let progress = countSlip(recordExamSubmission(createEmptyProgress(), id, false, 'a'), id)
    expect(startOver(progress, id)).toBe(progress)
    progress = recordExamSubmission(clearExamSubmission(progress, id), id, true, 'b')
    let rated = rateAttempt(progress, id, 'exam', false)
    expect(rated.rank).toBe('S')
    rated = rateAttempt(recordExamSubmission(clearExamSubmission(rated.progress, id), id, true, 'b'), id, 'exam', false)
    expect(rated.rank).toBe('SS')
  })

  test('exercises passed before ranks existed get none until they are written again', () => {
    const old = createEmptyProgress()
    old.items[id] = { completed: true, attempts: 1 }
    const rated = rateAttempt(pass(countSlip(old, id)), id, 'learn', false)
    expect(rated.rank).toBeUndefined()
    expect(rated.progress.items[id]!.rank).toBeUndefined()
    expect(rateAttempt(pass(startOver(old, id)), id, 'learn', false).rank).toBe('S')
  })

  test('export and import keep rank, slips and profile and refuse broken ones', () => {
    const progress: LearningProgress = {
      ...rateAttempt(pass(createEmptyProgress()), id, 'learn', false).progress,
      profile: { name: 'Kim', weeklyGoal: 6, picture: 'data:image/jpeg;base64,AAAA', avatar: 'fox', background: '#b84a52', introSeen: true }
    }
    expect(parseProgressImport(serializeProgress(progress))).toEqual(progress)
    const broken = (change: (copy: LearningProgress) => void) => {
      const copy = structuredClone(progress)
      change(copy)
      return () => parseProgressImport(serializeProgress(copy))
    }
    for (const weeklyGoal of [0, 8, 2.5]) {
      expect(broken((copy) => { copy.profile!.weeklyGoal = weeklyGoal })).toThrow()
    }
    expect(broken((copy) => Object.assign(copy.items[id]!, { rank: 'X' }))).toThrow()
    expect(broken((copy) => Object.assign(copy.items[id]!, { slips: -1 }))).toThrow()
    expect(broken((copy) => Object.assign(copy.profile!, { picture: 'https://example.com/a.png' }))).toThrow()
    expect(broken((copy) => Object.assign(copy.profile!, { background: 'url(https://example.com/a.png)' }))).toThrow()
    expect(broken((copy) => Object.assign(copy.profile!, { picture: 'data:image/svg+xml;base64,AAAA' }))).toThrow()
  })

  test('levels follow the XP, and the highest one is within reach of the real exercises', () => {
    expect(levelOf(0)).toMatchObject({ id: 'bit', share: 0 })
    expect(levelOf(299).id).toBe('bit')
    expect(levelOf(300).id).toBe('byte')
    expect(levelOf(99_999)).toMatchObject({ id: 'neuron', share: 1, next: undefined })
    const rated = EXERCISES.filter((exercise) => exercise.kind !== 'card')
    expect(LEVELS.at(-1)!.from).toBeLessThan((rated.length * RANK_XP.A) / 1.25)
  })

  test('the week runs from Monday to Sunday', () => {
    const progress = createEmptyProgress()
    const at = (day: number) => new Date(2026, 11, day, 12).toISOString()
    for (const day of [13, 14, 18, 20, 21]) progress.items[String(day)] = { completed: true, attempts: 1, completedAt: at(day) }
    // 18 December 2026 is a Friday.
    expect(learningWeek(progress, new Date(2026, 11, 18, 23))).toEqual([true, false, false, false, true, false, true])
    expect(learningWeek(progress, new Date(2026, 11, 20, 1))).toEqual([true, false, false, false, true, false, true])
  })

  test('the study time of the week is read per day, Monday to Sunday', () => {
    const progress = { ...createEmptyProgress(), studySeconds: { '2026-12-13': 90, '2026-12-14': 60, '2026-12-20': 3600, '2026-12-21': 5 } }
    expect(studyWeek(progress, new Date(2026, 11, 18))).toEqual([60, 0, 0, 0, 0, 0, 3600])
    expect(studyWeek(createEmptyProgress(), new Date(2026, 11, 18))).toEqual([0, 0, 0, 0, 0, 0, 0])
  })
})
