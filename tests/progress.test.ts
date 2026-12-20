import { describe, expect, test } from 'vitest'
import type { Exercise } from '../src/shared/exercise'
import { recommendPlacement } from '../src/shared/placement'
import {
  acknowledgeItemUpdate,
  clearExamSubmission,
  countUpdatedTopics,
  createEmptyProgress,
  getDueTopics,
  getTopicItemVersions,
  getTopicUpdatedItems,
  groupedProgressSummary,
  hasLearningActivity,
  isItemUpdated,
  isTopicMastered,
  isTopicReviewDue,
  isTopicUnderstood,
  type LearningProgress,
  markItemCompleted,
  MAX_SAVED_SOLUTIONS,
  PROGRESS_SCHEMA_VERSION,
  upgradeProgress,
  markTopicUnderstood,
  nextRecommendedItem,
  nextStartItem,
  placedTopic,
  addStudyTime,
  MAX_STUDY_DAYS,
  parseProgressImport,
  pathProgressSummary,
  pickReviewExercise,
  recordCardReview,
  recordExamSubmission,
  recordTopicReview,
  saveItemDraft,
  savePlacementResult,
  serializeProgress,
  setActivePath,
  setCardDefaultMode,
  topicProgressSummary,
  unmarkTopicUnderstood
} from '../src/shared/progress'
import { arePrerequisitesMet, getNextSuggestion } from '../src/shared/recommendations'
import { buildDueQueue, daysUntilReview, gradeCardReview, isReviewDue, scheduleReview } from '../src/shared/srs'
import { getContentVersion, sameOutputText, type Lesson, type PredictTask, type Topic } from '../src/shared/topic'

const makeLesson = (id: string): Lesson => ({
  id,
  area: 'python',
  language: 'python',
  paths: ['complete-beginner'],
  pythonVersion: '3.14',
  status: 'reviewed',
  sources: ['https://docs.python.org/3/'],
  i18n: {
    en: {
      title: id,
      term: 'Term',
      termSummary: 'Summary',
      tryPrompt: 'Try',
      stepNotes: {}
    }
  },
  markdownByLocale: { en: 'Text' },
  demoCode: 'x = 1\n'
})

const makePredict = (id: string): PredictTask => ({
  id,
  area: 'python',
  language: 'python',
  paths: ['complete-beginner'],
  pythonVersion: '3.14',
  status: 'reviewed',
  sources: ['https://docs.python.org/3/'],
  expectedOutput: '1\n',
  i18n: { en: { title: id, explanation: 'Because' } },
  promptMarkdownByLocale: { en: 'Prompt' },
  code: 'print(1)\n'
})

const makeExercise = (id: string, mode: 'learn' | 'exam'): Exercise => ({
  id,
  area: 'python',
  language: 'python',
  kind: 'exercise',
  mode,
  form: 'program',
  task: 'write',
  paths: ['complete-beginner'],
  pythonVersion: '3.14',
  sources: ['https://docs.python.org/3/'],
  status: 'reviewed',
  i18n: { en: { topic: 'T', title: id } },
  examples: [],
  commonMistakes: [],
  idioms: [],
  alternatives: [],
  taskMarkdownByLocale: { en: 'Task' },
  starterCode: '',
  solutionCode: '',
  testsCode: '',
  extraFiles: [],
  starterFiles: {},
  solutionFiles: {}
})

const topic1: Topic = {
  id: 'python/variables',
  folder: 'variables',
  area: 'python',
  language: 'python',
  paths: ['complete-beginner'],
  i18n: { en: { title: 'Variables', summary: 'Names and values.' } },
  understand: [makeLesson('python/variables/01-understand')],
  predict: [makePredict('python/variables/02a-predict')],
  write: [makeExercise('python/variables/03-write', 'learn')],
  prove: [
    makeExercise('python/variables/06-exam', 'exam'),
    makeExercise('python/variables/07-exam', 'exam')
  ]
}

const topic2: Topic = {
  id: 'python/conditions',
  folder: 'conditions',
  area: 'python',
  language: 'python',
  paths: ['complete-beginner'],
  i18n: { en: { title: 'Conditions', summary: 'Branches.' } },
  understand: [makeLesson('python/conditions/01-understand')],
  predict: [],
  write: [makeExercise('python/conditions/03-write', 'learn')],
  prove: [makeExercise('python/conditions/06-exam', 'exam')]
}

describe('learning progress model', () => {
  test('only marks a topic mastered after passing a prove exam', () => {
    let progress = createEmptyProgress()
    expect(isTopicMastered(topic1, progress)).toBe(false)

    progress = markItemCompleted(progress, 'python/variables/01-understand')
    progress = markItemCompleted(progress, 'python/variables/02a-predict')
    progress = markItemCompleted(progress, 'python/variables/03-write')
    expect(isTopicMastered(topic1, progress)).toBe(false)
    expect(topicProgressSummary(topic1, progress)).toEqual({
      understandDone: 1,
      understandTotal: 1,
      predictDone: 1,
      predictTotal: 1,
      writeDone: 1,
      writeTotal: 1,
      proveDone: 0,
      mastered: false,
      understood: false
    })

    // A failed exam submission records the submission without marking mastered.
    progress = recordExamSubmission(progress, 'python/variables/06-exam', false, 'bad code')
    expect(isTopicMastered(topic1, progress)).toBe(false)
    expect(progress.exams['python/variables/06-exam']).toEqual({ submitted: true, passed: false })
    expect(nextRecommendedItem([topic1, topic2], progress)).toEqual({
      topicId: 'python/variables',
      phase: 'prove',
      itemId: 'python/variables/07-exam'
    })

    // Passing one prove exercise masters the topic and moves recommendation to topic 2.
    progress = recordExamSubmission(progress, 'python/variables/07-exam', true, 'good code')
    expect(isTopicMastered(topic1, progress)).toBe(true)
    expect(pathProgressSummary([topic1, topic2], progress)).toEqual({
      topicsMastered: 1,
      topicsUnderstood: 0,
      topicsTotal: 2,
      stepsDone: 4,
      stepsTotal: 7
    })
    expect(nextRecommendedItem([topic1, topic2], progress)).toEqual({
      topicId: 'python/conditions',
      phase: 'understand',
      itemId: 'python/conditions/01-understand'
    })

    // Clearing submission for a fresh retry keeps prior completed status intact.
    const retried = clearExamSubmission(progress, 'python/variables/07-exam')
    expect(retried.exams['python/variables/07-exam']).toBeUndefined()
    expect(isTopicMastered(topic1, retried)).toBe(true)
  })

  test('returns null from nextRecommendedItem when every topic is complete', () => {
    let progress = createEmptyProgress()
    for (const id of [
      'python/variables/01-understand',
      'python/variables/02a-predict',
      'python/variables/03-write',
      'python/variables/06-exam',
      'python/conditions/01-understand',
      'python/conditions/03-write',
      'python/conditions/06-exam'
    ]) {
      progress = markItemCompleted(progress, id)
    }
    expect(nextRecommendedItem([topic1, topic2], progress)).toBeNull()
  })

  test('serializes and validates exported progress JSON strictly', () => {
    let progress = createEmptyProgress()
    progress = saveItemDraft(progress, 'python/variables/03-write', 'print("hi")')
    progress = markItemCompleted(progress, 'python/variables/01-understand', '2026-12-13T12:00:00.000Z')
    progress = recordExamSubmission(progress, 'python/variables/06-exam', true, 'ok', '2026-12-13T12:05:00.000Z')

    const raw = serializeProgress(progress)
    expect(parseProgressImport(raw)).toEqual(progress)

    expect(() => parseProgressImport('not json')).toThrow()
    expect(() => parseProgressImport(JSON.stringify({ app: 'other', version: 1, progress }))).toThrow()
    expect(() => parseProgressImport(JSON.stringify({ app: 'studylus', version: 99, progress }))).toThrow()
    expect(() =>
      parseProgressImport(
        JSON.stringify({
          app: 'studylus',
          version: 2,
          progress: { version: 2, activePath: 'complete-beginner', items: { bad: { completed: 'yes', attempts: 0 } }, exams: {} }
        })
      )
    ).toThrow()
    expect(() => parseProgressImport('x'.repeat(2_000_001))).toThrow()

    // Accepts legacy v1 export files that omit understoodTopics.
    const legacy = JSON.parse(raw) as { app: string; version: number; exportedAt: string; progress: Record<string, unknown> }
    delete legacy.progress.understoodTopics
    expect(parseProgressImport(JSON.stringify(legacy)).understoodTopics).toEqual({})

    expect(() =>
      parseProgressImport(
        JSON.stringify({
          app: 'studylus',
          version: 2,
          progress: { ...progress, understoodTopics: { bad: 123 } }
        })
      )
    ).toThrow()
  })

  test('supports marking topics understood without counting them as mastered', () => {
    let progress = createEmptyProgress()
    progress = markTopicUnderstood(progress, topic1.id, '2026-12-13T12:10:00.000Z')
    expect(isTopicUnderstood(topic1, progress)).toBe(true)
    expect(isTopicMastered(topic1, progress)).toBe(false)
    expect(pathProgressSummary([topic1, topic2], progress)).toEqual({
      topicsMastered: 0,
      topicsUnderstood: 1,
      topicsTotal: 2,
      stepsDone: 4,
      stepsTotal: 7
    })
    // A group counts as understood only when nothing in it is open.
    expect(groupedProgressSummary([[topic1, topic2]], progress)).toMatchObject({ topicsUnderstood: 0, topicsTotal: 1 })
    expect(groupedProgressSummary([[topic1], [topic2]], progress)).toMatchObject({ topicsUnderstood: 1, topicsTotal: 2 })
    expect(nextRecommendedItem([topic1, topic2], progress)).toEqual({
      topicId: 'python/conditions',
      phase: 'understand',
      itemId: 'python/conditions/01-understand'
    })

    // Round-trips understoodTopics cleanly.
    expect(parseProgressImport(serializeProgress(progress))).toEqual(progress)

    // Passing a Prove exam upgrades an understood topic to Mastered.
    const mastered = recordExamSubmission(progress, 'python/variables/06-exam', true, 'ok')
    expect(isTopicMastered(topic1, mastered)).toBe(true)
    expect(isTopicUnderstood(topic1, mastered)).toBe(false)
    // Mastering a topic skips any remaining earlier steps in that topic and moves to topic2.
    expect(nextRecommendedItem([topic1, topic2], mastered)).toEqual({
      topicId: 'python/conditions',
      phase: 'understand',
      itemId: 'python/conditions/01-understand'
    })

    // Reopening returns the topic to open while keeping item completions intact.
    const reopened = unmarkTopicUnderstood(
      markItemCompleted(progress, 'python/variables/01-understand'),
      topic1.id
    )
    expect(isTopicUnderstood(topic1, reopened)).toBe(false)
    expect(nextRecommendedItem([topic1, topic2], reopened)).toEqual({
      topicId: 'python/variables',
      phase: 'predict',
      itemId: 'python/variables/02a-predict'
    })
  })

  test('matches Python same_output comparison rules', () => {
    expect(sameOutputText('10\n20\n', '10\n20')).toBe(true)
    expect(sameOutputText('10   \r\n20  \r\n\r\n', '10\n20\n')).toBe(true)
    expect(sameOutputText('10\n20\n', '10\n 20\n')).toBe(false)
    expect(sameOutputText('', '   \n')).toBe(true)
  })

  test('grades and schedules spaced-repetition reviews in Exam vs Learn modes', () => {
    expect(gradeCardReview({ passed: false, cases: [] }, [])).toBe('again')
    expect(
      gradeCardReview({ passed: true, cases: [] }, [{ rule: 'index-loop', mark: '?!', line: 2 }])
    ).toBe('works-but')
    expect(
      gradeCardReview({ passed: true, cases: [] }, [{ rule: 'direct-loop', mark: '!', line: 2 }])
    ).toBe('solid')

    const t0 = Date.parse('2026-12-13T10:00:00.000Z')
    const againState = scheduleReview(undefined, 'again', 'exam', t0)
    expect(againState.intervalDays).toBe(0)
    expect(againState.repetitions).toBe(0)
    expect(Date.parse(againState.nextReviewAt)).toBe(t0 + 10 * 60_000)

    const exam1 = scheduleReview(undefined, 'solid', 'exam', t0)
    expect(exam1.intervalDays).toBe(2)
    const exam2 = scheduleReview(exam1, 'solid', 'exam', t0 + 2 * 86_400_000)
    expect(exam2.intervalDays).toBe(6)
    const exam3 = scheduleReview(exam2, 'solid', 'exam', t0 + 8 * 86_400_000)
    expect(exam3.intervalDays).toBeGreaterThan(6)

    const learn1 = scheduleReview(undefined, 'solid', 'learn', t0)
    expect(learn1.intervalDays).toBe(1)
    const learnWorksBut = scheduleReview(undefined, 'works-but', 'learn', t0)
    expect(learnWorksBut.intervalDays).toBe(0.5)

    expect(isReviewDue(undefined, t0)).toBe(true)
    expect(isReviewDue(exam1, t0)).toBe(false)
    expect(isReviewDue(exam1, Date.parse(exam1.nextReviewAt))).toBe(true)

    const queue = buildDueQueue(['c1', 'c2', 'c3', 'c4'], {
      c1: scheduleReview(undefined, 'solid', 'exam', t0), // not due
      c2: scheduleReview(undefined, 'again', 'exam', t0 - 20 * 60_000), // due earlier
      c3: scheduleReview(undefined, 'works-but', 'exam', t0 - 2 * 86_400_000) // due even earlier
    }, t0)
    expect(queue).toEqual(['c3', 'c2', 'c4'])
  })

  test('recommends beginner, learn-syntax, or intermediate paths from placement', () => {
    expect(recommendPlacement({ hasProgrammed: false, knowsLanguage: 'no' }, 0)).toEqual({
      areaId: 'python',
      pathId: 'complete-beginner',
      topicFolder: 'variables',
      reasonKey: 'beginner'
    })
    expect(recommendPlacement({ hasProgrammed: true, knowsLanguage: 'no' }, 1)).toMatchObject({
      areaId: 'python',
      pathId: 'learn-syntax',
      topicFolder: 'syntax-basics'
    })
    expect(recommendPlacement({ hasProgrammed: true, knowsLanguage: 'some' }, 4)).toMatchObject({
      areaId: 'python',
      pathId: 'learn-syntax',
      topicFolder: 'syntax-control-flow'
    })
    expect(recommendPlacement({ hasProgrammed: true, knowsLanguage: 'well' }, 9)).toEqual({
      areaId: 'intermediate',
      pathId: 'intermediate',
      topicFolder: 'recursion',
      reasonKey: 'readyIntermediate'
    })
    expect(recommendPlacement({ hasProgrammed: false, knowsLanguage: 'no' }, 0, 'javascript')).toEqual({
      areaId: 'python',
      pathId: 'complete-beginner',
      topicFolder: 'variables',
      reasonKey: 'beginner'
    })
    expect(recommendPlacement({ hasProgrammed: true, knowsLanguage: 'no' }, 1, 'javascript')).toEqual({
      areaId: 'javascript',
      pathId: 'learn-syntax',
      topicFolder: 'syntax-basics',
      reasonKey: 'switcherStart'
    })
    expect(recommendPlacement({ hasProgrammed: true, knowsLanguage: 'well' }, 9, 'javascript')).toEqual({
      areaId: 'javascript',
      pathId: 'keep-learning',
      topicFolder: 'kl-arrays-iterables',
      reasonKey: 'readyKeepLearning'
    })
  })

  test('a placement starts the chosen topic of its own area and path, and drops the old last step', () => {
    const placement = {
      areaId: 'python',
      pathId: 'complete-beginner',
      topicFolder: 'conditions',
      score: 3,
      answered: 3,
      total: 8,
      skipped: false,
      stoppedEarly: false,
      completedAt: '2026-01-01T00:00:00.000Z'
    }
    const old = markItemCompleted(createEmptyProgress(), 'python/variables/01-understand')
    expect(old.lastItemId).toBe('python/variables/01-understand')
    const placed = savePlacementResult(createEmptyProgress(), placement)
    expect('lastItemId' in savePlacementResult(old, placement)).toBe(false)
    expect(savePlacementResult(old, placement)).toMatchObject({ activeArea: 'python', activePath: 'complete-beginner', placement })

    const topics = [topic1, topic2]
    expect(nextStartItem(topics, placed, 'python', 'complete-beginner')).toEqual({
      topicId: topic2.id,
      phase: 'understand',
      itemId: 'python/conditions/01-understand'
    })
    // Another area with the same path id and topic folders is not placed.
    expect(placedTopic(topics, placed, 'javascript', 'complete-beginner')).toBeUndefined()
    expect(nextStartItem(topics, placed, 'javascript', 'complete-beginner')?.topicId).toBe(topic1.id)
    // Once something in the path is done, the placement no longer decides.
    const started = markItemCompleted(placed, 'python/variables/01-understand')
    expect(placedTopic(topics, started, 'python', 'complete-beginner')).toBeUndefined()
    expect(nextStartItem(topics, started, 'python', 'complete-beginner')?.topicId).toBe(topic1.id)
  })

  test('without reviews, Home is not sent to a due review', () => {
    const t0 = Date.parse('2026-01-01T00:00:00.000Z')
    let progress = recordExamSubmission(createEmptyProgress(), 'python/variables/06-exam', true, 'ok', new Date(t0).toISOString())
    progress = recordTopicReview(progress, topic1.id, 'python/variables/06-exam', 'solid', t0)
    const ask = (withReviews: LearningProgress) =>
      getNextSuggestion({
        areaId: 'python',
        pathId: 'complete-beginner',
        pathTopics: [topic1, topic2],
        allAreaTopics: [topic1, topic2],
        progress: withReviews,
        currentItemId: 'python/variables/03-write',
        currentTopicId: topic1.id,
        nowMs: t0 + 3 * 86_400_000
      })
    expect(ask(progress)?.kind).toBe('due-review')
    expect(ask({ ...progress, reviews: {} })).toMatchObject({ kind: 'next-topic', topicId: topic2.id })
  })

  test('persists and validates card reviews, mode setting, active area, and placement in progress JSON', () => {
    let progress = createEmptyProgress()
    expect(hasLearningActivity(progress)).toBe(false)

    progress = setActivePath(progress, 'python', 'learn-syntax')
    progress = setCardDefaultMode(progress, 'learn')
    progress = recordCardReview(
      progress,
      'python/cards/01-classify-temp',
      'solid',
      'learn',
      'def classify_temp(c): return "mild"',
      Date.parse('2026-12-13T12:00:00.000Z')
    )
    progress = savePlacementResult(progress, {
      areaId: 'python',
      pathId: 'learn-syntax',
      topicFolder: 'syntax-control-flow',
      score: 4,
      answered: 7,
      total: 10,
      skipped: false,
      stoppedEarly: true,
      completedAt: '2026-12-13T12:05:00.000Z'
    })

    expect(hasLearningActivity(progress)).toBe(true)
    const roundTripped = parseProgressImport(serializeProgress(progress))
    expect(roundTripped).toEqual(progress)

    // Legacy export without Etappe 4 fields loads cleanly with defaults.
    const legacy = JSON.parse(serializeProgress(createEmptyProgress())) as {
      app: string
      version: number
      exportedAt: string
      progress: Record<string, unknown>
    }
    delete legacy.progress.activeArea
    delete legacy.progress.cardDefaultMode
    delete legacy.progress.reviews
    const parsedLegacy = parseProgressImport(JSON.stringify(legacy))
    expect(parsedLegacy.activeArea).toBe('python')
    expect(parsedLegacy.cardDefaultMode).toBe('exam')
    expect(parsedLegacy.reviews).toEqual({})
  })

  test('schedules topic spaced-repetition reviews, rotates prove exercises, and recommends next steps', () => {
    const t0 = Date.parse('2026-12-13T10:00:00.000Z')
    const klTopic1: Topic = {
      ...topic1,
      id: 'python/kl-numpy',
      folder: 'kl-numpy',
      paths: ['keep-learning'],
      pillar: 'libraries',
      packages: ['numpy'],
      understand: [makeLesson('python/kl-numpy/01-understand')],
      predict: [makePredict('python/kl-numpy/02a-predict')],
      write: [makeExercise('python/kl-numpy/03-write', 'learn')],
      prove: [makeExercise('python/kl-numpy/06-exam', 'exam')]
    }
    const klTopic2: Topic = {
      ...topic2,
      id: 'python/kl-pandas',
      folder: 'kl-pandas',
      paths: ['keep-learning'],
      pillar: 'libraries',
      packages: ['pandas'],
      prerequisites: ['python/kl-numpy']
    }
    const klTopic3: Topic = {
      ...topic2,
      id: 'python/kl-collections',
      folder: 'kl-collections',
      paths: ['keep-learning'],
      pillar: 'stdlib',
      understand: [makeLesson('python/kl-collections/01-understand')],
      predict: [],
      write: [makeExercise('python/kl-collections/03-write', 'learn')],
      prove: [makeExercise('python/kl-collections/06-exam', 'exam')]
    }

    let progress = createEmptyProgress('keep-learning', 'python')
    // Continue current topic mid-way
    progress = markItemCompleted(progress, 'python/variables/01-understand')
    expect(
      getNextSuggestion({
        areaId: 'python',
        pathId: 'complete-beginner',
        pathTopics: [topic1, topic2],
        allAreaTopics: [topic1, topic2],
        progress,
        currentItemId: 'python/variables/01-understand',
        currentTopicId: topic1.id,
        nowMs: t0
      })
    ).toEqual({
      kind: 'continue-topic',
      areaId: 'python',
      pathId: 'complete-beginner',
      topicId: topic1.id,
      itemRef: { topicId: topic1.id, phase: 'predict', itemId: 'python/variables/02a-predict' }
    })

    // Master topic1 and schedule its review; verify exercise rotation & due queue
    progress = recordExamSubmission(progress, 'python/variables/06-exam', true, 'ok', new Date(t0).toISOString())
    progress = recordTopicReview(progress, topic1.id, 'python/variables/06-exam', 'solid', t0)
    expect(isTopicReviewDue(topic1, progress, t0)).toBe(false)
    expect(daysUntilReview(progress.reviews[topic1.id]!, t0)).toBe(2)
    expect(pickReviewExercise(topic1, progress).id).toBe('python/variables/07-exam')
    expect(parseProgressImport(serializeProgress(progress))).toEqual(progress)

    // Two days later topic1 is due even from keep-learning (cross-path area due review)
    const twoDaysLater = t0 + 2 * 86_400_000
    expect(isTopicReviewDue(topic1, progress, twoDaysLater)).toBe(true)
    expect(getDueTopics([topic1, topic2], progress, twoDaysLater).map((t) => t.id)).toEqual([topic1.id])
    expect(
      getNextSuggestion({
        areaId: 'python',
        pathId: 'keep-learning',
        pathTopics: [klTopic2, klTopic3],
        allAreaTopics: [topic1, klTopic1, klTopic2, klTopic3],
        progress,
        nowMs: twoDaysLater
      })
    ).toMatchObject({
      kind: 'due-review',
      topicId: topic1.id,
      isTopicReview: true,
      itemRef: { topicId: topic1.id, phase: 'prove', itemId: 'python/variables/07-exam' }
    })

    // Prerequisites: klTopic2 requires klTopic1; without klTopic1 mastered/understood, klTopic3 is suggested first
    const byId = new Map([klTopic1, klTopic2, klTopic3].map((t) => [t.id, t]))
    expect(arePrerequisitesMet(klTopic2, byId, progress)).toBe(false)
    expect(
      getNextSuggestion({
        areaId: 'python',
        pathId: 'keep-learning',
        pathTopics: [klTopic2, klTopic3],
        allAreaTopics: [klTopic1, klTopic2, klTopic3],
        progress,
        nowMs: t0
      })
    ).toMatchObject({
      kind: 'next-topic',
      topicId: klTopic3.id
    })

    // Once all topics in a path are mastered and none due, returns practice-refresh
    let allDone = recordExamSubmission(progress, 'python/kl-collections/06-exam', true, 'ok')
    allDone = recordTopicReview(allDone, klTopic3.id, 'python/kl-collections/06-exam', 'solid', t0)
    expect(
      getNextSuggestion({
        areaId: 'python',
        pathId: 'keep-learning',
        pathTopics: [klTopic3],
        allAreaTopics: [klTopic3],
        progress: allDone,
        nowMs: t0
      })
    ).toMatchObject({
      kind: 'practice-refresh',
      topicId: klTopic3.id,
      isTopicReview: true
    })

    // If all topics are only marked understood and flashcards are due, returns due-cards
    const understoodOnly = markTopicUnderstood(createEmptyProgress('keep-learning', 'python'), klTopic3.id)
    expect(
      getNextSuggestion({
        areaId: 'python',
        pathId: 'keep-learning',
        pathTopics: [klTopic3],
        allAreaTopics: [klTopic3],
        progress: understoodOnly,
        dueCardCount: 4,
        nowMs: t0
      })
    ).toEqual({
      kind: 'due-cards',
      areaId: 'python',
      pathId: 'keep-learning',
      cardCount: 4
    })
  })

  test('tracks contentVersion updates across completed items, understood topics, and serialization', () => {
    const lessonV2: Lesson = {
      ...makeLesson('python/variables/01-understand'),
      contentVersion: 2,
      i18n: {
        en: {
          ...makeLesson('python/variables/01-understand').i18n.en!,
          updatedNote: 'Clarified assignment example.'
        }
      }
    }
    const predictV2: PredictTask = { ...makePredict('python/variables/02a-predict'), contentVersion: 2 }
    const writeV2: Exercise = { ...makeExercise('python/variables/03-write', 'learn'), contentVersion: 2 }
    const proveV2: Exercise = { ...makeExercise('python/variables/06-exam', 'exam'), contentVersion: 2 }
    const versionedTopic: Topic = {
      ...topic1,
      understand: [lessonV2],
      predict: [predictV2],
      write: [writeV2],
      prove: [proveV2]
    }

    // Default contentVersion helper and new users see no false update notices.
    expect(getContentVersion(topic1.understand[0]!)).toBe(1)
    expect(getContentVersion(lessonV2)).toBe(2)
    let progress = createEmptyProgress()
    expect(isItemUpdated(lessonV2, progress, versionedTopic.id)).toBe(false)
    expect(getTopicUpdatedItems(versionedTopic, progress)).toEqual([])
    expect(countUpdatedTopics([versionedTopic, topic2], progress)).toBe(0)

    // Completing at v1, then bumping lesson to v2 flags the lesson as updated.
    progress = markItemCompleted(progress, lessonV2.id, '2026-12-13T10:00:00.000Z', 1)
    expect(isItemUpdated(lessonV2, progress, versionedTopic.id)).toBe(true)
    expect(getTopicUpdatedItems(versionedTopic, progress)).toEqual([
      { topicId: versionedTopic.id, phase: 'understand', itemId: lessonV2.id }
    ])
    expect(countUpdatedTopics([versionedTopic, topic2], progress)).toBe(1)

    // Saving a draft or clearing an exam retry preserves completedVersion.
    progress = recordExamSubmission(progress, proveV2.id, true, 'ok', '2026-12-13T10:05:00.000Z', 2)
    progress = saveItemDraft(progress, proveV2.id, 'ok edited')
    progress = clearExamSubmission(progress, proveV2.id)
    expect(progress.items[proveV2.id]?.completedVersion).toBe(2)
    expect(isItemUpdated(proveV2, progress, versionedTopic.id)).toBe(false)

    // Acknowledging v2 clears notice; bumping to v3 surfaces it; re-completing at v3 clears it again.
    progress = acknowledgeItemUpdate(progress, lessonV2.id, 2)
    expect(isItemUpdated(lessonV2, progress, versionedTopic.id)).toBe(false)
    const lessonV3: Lesson = { ...lessonV2, contentVersion: 3 }
    expect(isItemUpdated(lessonV3, progress, versionedTopic.id)).toBe(true)
    progress = markItemCompleted(progress, lessonV3.id, '2026-12-13T10:10:00.000Z', 3)
    expect(isItemUpdated(lessonV3, progress, versionedTopic.id)).toBe(false)

    // Marking a topic understood captures current item versions, so v2 does not false-alert while v3 does.
    let understood = markTopicUnderstood(
      createEmptyProgress(),
      versionedTopic.id,
      '2026-12-13T11:00:00.000Z',
      getTopicItemVersions(versionedTopic)
    )
    expect(isItemUpdated(predictV2, understood, versionedTopic.id)).toBe(false)
    const predictV3: PredictTask = { ...predictV2, contentVersion: 3 }
    expect(isItemUpdated(predictV3, understood, versionedTopic.id)).toBe(true)

    // Round-trips completedVersion & seenVersions, migrates legacy files, and rejects invalid versions.
    const roundTripped = parseProgressImport(serializeProgress(progress))
    expect(roundTripped).toEqual(progress)

    const legacy = JSON.parse(serializeProgress(progress)) as {
      app: string
      version: number
      exportedAt: string
      progress: Record<string, unknown>
    }
    delete legacy.progress.seenVersions
    const parsedLegacy = parseProgressImport(JSON.stringify(legacy))
    expect(parsedLegacy.seenVersions).toEqual({})

    expect(() =>
      parseProgressImport(
        JSON.stringify({
          app: 'studylus',
          version: 2,
          progress: { ...progress, seenVersions: { bad: 0 } }
        })
      )
    ).toThrow()
    expect(() =>
      parseProgressImport(
        JSON.stringify({
          app: 'studylus',
          version: 2,
          progress: {
            ...progress,
            items: { bad: { completed: true, attempts: 1, completedVersion: 1.5 } }
          }
        })
      )
    ).toThrow()
  })

  test('upgrades version 1 progress and keeps its drafts', () => {
    const v1 = {
      version: 1,
      activeArea: 'python',
      activePath: 'complete-beginner',
      cardDefaultMode: 'exam',
      items: { a: { completed: false, attempts: 0, draft: 'print(1)' } },
      exams: {},
      understoodTopics: {},
      reviews: {},
      seenVersions: {}
    }
    const parsed = parseProgressImport(JSON.stringify({ app: 'studylus', version: 1, progress: v1 }))
    expect(parsed.version).toBe(PROGRESS_SCHEMA_VERSION)
    expect(parsed.items.a?.draft).toBe('print(1)')
    expect(upgradeProgress(v1)).toEqual({ ...v1, version: 2 })
    // Outer and inner version must agree, newer files are refused.
    expect(() => parseProgressImport(JSON.stringify({ app: 'studylus', version: 2, progress: v1 }))).toThrow()
    expect(() =>
      parseProgressImport(JSON.stringify({ app: 'studylus', version: 3, progress: { ...v1, version: 3 } }))
    ).toThrow()
  })

  test('keeps the files of a draft and passed solutions apart from the draft', () => {
    let progress = createEmptyProgress()
    progress = saveItemDraft(progress, 'x', 'import shapes', { 'shapes.py': 'def area(): ...' })
    expect(progress.items.x?.draftFiles).toEqual({ 'shapes.py': 'def area(): ...' })
    progress = markItemCompleted(progress, 'x', '2026-12-17T10:00:00.000Z', 2, {
      code: 'import shapes',
      files: { 'shapes.py': 'def area(): return 1' }
    })
    // Writing on and resetting change the draft, not the solution.
    progress = saveItemDraft(progress, 'x', '')
    expect(progress.items.x?.draftFiles).toBeUndefined()
    expect(progress.items.x?.solutions).toEqual([
      { savedAt: '2026-12-17T10:00:00.000Z', contentVersion: 2, code: 'import shapes', files: { 'shapes.py': 'def area(): return 1' } }
    ])
    // The same solution again is not stored twice, and only the newest ones are kept.
    progress = markItemCompleted(progress, 'x', '2026-12-17T11:00:00.000Z', 2, {
      code: 'import shapes',
      files: { 'shapes.py': 'def area(): return 1' }
    })
    expect(progress.items.x?.solutions).toHaveLength(1)
    for (let i = 0; i < MAX_SAVED_SOLUTIONS + 2; i++) {
      progress = recordExamSubmission(progress, 'x', true, `code ${i}`, `2026-12-17T12:0${i % 10}:00.000Z`)
    }
    expect(progress.items.x?.solutions).toHaveLength(MAX_SAVED_SOLUTIONS)
    expect(progress.items.x?.solutions?.[0]?.code).toBe(`code ${MAX_SAVED_SOLUTIONS + 1}`)
    progress = recordExamSubmission(progress, 'x', false, 'wrong')
    expect(progress.items.x?.solutions?.[0]?.code).toBe(`code ${MAX_SAVED_SOLUTIONS + 1}`)
    progress = clearExamSubmission(progress, 'x')
    expect(progress.items.x?.solutions).toHaveLength(MAX_SAVED_SOLUTIONS)

    expect(parseProgressImport(serializeProgress(progress))).toEqual(progress)
    const raw = JSON.parse(serializeProgress(progress)) as { progress: { items: Record<string, Record<string, unknown>> } }
    raw.progress.items.x!.draftFiles = { 'a.py': 1 }
    expect(() => parseProgressImport(JSON.stringify(raw))).toThrow()
    raw.progress.items.x!.draftFiles = {}
    raw.progress.items.x!.solutions = [{ savedAt: 'now', contentVersion: 0, code: '' }]
    expect(() => parseProgressImport(JSON.stringify(raw))).toThrow()
  })
})

describe('study time', () => {
  const noon = (day: number) => new Date(2026, 11, day, 12)

  test('adds up per local day and ignores nothing-to-add', () => {
    let progress = addStudyTime(createEmptyProgress(), 30, noon(20))
    progress = addStudyTime(progress, 45.9, noon(20))
    progress = addStudyTime(progress, 10, noon(19))
    expect(progress.studySeconds).toEqual({ '2026-12-20': 75, '2026-12-19': 10 })
    const same = createEmptyProgress()
    expect(addStudyTime(same, 0)).toBe(same)
    expect(addStudyTime(same, -5)).toBe(same)
    expect(addStudyTime(same, Number.NaN)).toBe(same)
  })

  test('a day holds at most 24 hours and only the newest days stay', () => {
    expect(addStudyTime({ ...createEmptyProgress(), studySeconds: { '2026-12-20': 86_000 } }, 5000, noon(20)).studySeconds).toEqual({
      '2026-12-20': 86_400
    })
    let progress = createEmptyProgress()
    for (let i = 0; i < MAX_STUDY_DAYS + 5; i++) progress = addStudyTime(progress, 60, new Date(2026, 0, 1 + i, 12))
    const days = Object.keys(progress.studySeconds!)
    expect(days).toHaveLength(MAX_STUDY_DAYS)
    expect(days).not.toContain('2026-01-01')
  })

  test('survives an export and drops invalid days on import', () => {
    const progress = addStudyTime(createEmptyProgress(), 120, noon(20))
    const file = (studySeconds: unknown) => JSON.stringify({ app: 'studylus', version: PROGRESS_SCHEMA_VERSION, progress: { ...progress, studySeconds } })
    expect(parseProgressImport(file(progress.studySeconds)).studySeconds).toEqual({ '2026-12-20': 120 })
    expect(
      parseProgressImport(file({ '2026-12-20': 60, today: 5, '2026-12-19': -1, '2026-12-18': 1.5, '2026-12-17': 99_999 })).studySeconds
    ).toEqual({ '2026-12-20': 60 })
    expect(parseProgressImport(file('x')).studySeconds).toBeUndefined()
  })
})
