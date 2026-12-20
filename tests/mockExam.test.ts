import { describe, expect, test } from 'vitest'
import { getArea, getAreaPuzzles } from '../src/content/exercises'
import { getAreaTopics } from '../src/content/topics'
import {
  MOCK_EXAM_TASKS,
  mockExamPool,
  mockExamRank,
  mockExamXp,
  pickMockExam,
  POINTS_PER_TASK,
  recordMockExam,
  taskPoints
} from '../src/shared/mockExam'
import { createEmptyProgress, parseProgressImport, serializeProgress } from '../src/shared/progress'
import { totalXp } from '../src/shared/ranks'

const result = (passed: number, failed: number) => ({
  passed: failed === 0,
  cases: [...Array(passed).fill(true), ...Array(failed).fill(false)].map((ok, i) => ({ name: String(i), passed: ok }))
})

describe('mock exam', () => {
  test.each(['python', 'javascript', 'lean'])('%s: three Prove tasks from other topics, then an easy and a medium puzzle', (areaId) => {
    const area = getArea(areaId)!
    const pool = mockExamPool(getAreaTopics(areaId), area.language, area.mockExamSkip)
    expect(pool.every(({ exercise }) => exercise.mode === 'exam' && exercise.language === area.language)).toBe(true)
    const picked = pickMockExam(pool, getAreaPuzzles(areaId))
    expect(picked).toHaveLength(MOCK_EXAM_TASKS)
    const prove = picked.slice(0, 3)
    expect(new Set(prove.map(({ topic }) => topic!.id)).size).toBe(3)
    expect(picked.slice(3).map(({ topic, exercise }) => [topic, exercise.kind, exercise.difficulty])).toEqual([
      [undefined, 'puzzle', 'easy'],
      [undefined, 'puzzle', 'medium']
    ])
  })

  test('the Lean exam leaves out the bonus chapter on concurrency', () => {
    const area = getArea('lean')!
    const pool = mockExamPool(getAreaTopics('lean'), area.language, area.mockExamSkip)
    expect(pool.some(({ topic }) => topic?.folder === 'fp-concurrency')).toBe(false)
  })

  test('without puzzles the exam is all Prove, repeating topics only when it must', () => {
    const pool = mockExamPool(getAreaTopics('python'), 'python')
    const ends = [pool[0]!.topic!.id, pool.at(-1)!.topic!.id]
    const twoTopics = pool.filter(({ topic }) => ends.includes(topic!.id))
    const picked = pickMockExam(twoTopics, [], 3)
    expect(new Set(picked.slice(0, 2).map(({ topic }) => topic!.id)).size).toBe(2)
    expect(picked).toHaveLength(3)
  })

  test('points follow the passed tests of each task, and an error is zero', () => {
    expect(taskPoints(result(4, 0))).toBe(POINTS_PER_TASK)
    expect(taskPoints(result(1, 3))).toBe(5)
    expect(taskPoints({ passed: false, cases: [], error: 'SyntaxError' })).toBe(0)
    expect(taskPoints(undefined)).toBe(0)
  })

  test('the timer doubles the XP, and only a full timed score reaches SS', () => {
    expect(mockExamXp(100, true)).toBe(100)
    expect(mockExamXp(75, false)).toBe(37)
    expect(mockExamRank(100, 100, true)).toBe('SS')
    expect(mockExamRank(100, 100, false)).toBe('S')
    expect(mockExamRank(80, 100, true)).toBe('A')
    expect(mockExamRank(5, 100, true)).toBe('D')
    expect(mockExamRank(0, 100, true)).toBe('F')
  })

  test('every exam adds XP, keeps it after an export, and only the newest results are kept', () => {
    let progress = createEmptyProgress()
    for (let i = 0; i < 25; i += 1) {
      progress = recordMockExam(progress, {
        areaId: 'python',
        finishedAt: new Date(2026, 11, 20, 0, i).toISOString(),
        points: 60,
        maxPoints: 100,
        timed: true,
        xp: 60
      })
    }
    expect(totalXp(progress)).toBe(25 * 60)
    expect(progress.mockExams).toHaveLength(20)
    const imported = parseProgressImport(serializeProgress(progress))
    expect(totalXp(imported)).toBe(25 * 60)
    expect(imported.mockExams).toEqual(progress.mockExams)
    const broken = JSON.parse(serializeProgress(progress))
    broken.progress.examXp = -5
    broken.progress.mockExams[0].points = 500
    const cleaned = parseProgressImport(JSON.stringify(broken))
    expect(cleaned.examXp).toBeUndefined()
    expect(cleaned.mockExams).toHaveLength(19)
  })
})
