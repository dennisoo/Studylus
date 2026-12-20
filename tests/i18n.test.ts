import { describe, expect, test } from 'vitest'
import { EXERCISES } from '../src/content/exercises'
import { getPathTopics } from '../src/content/topics'
import { resolveExerciseText } from '../src/shared/exercise'
import { DEFAULT_LOCALE, getMessages, isLocale } from '../src/shared/i18n'
import { resolveLessonText, resolvePredictText, resolveTopicText } from '../src/shared/topic'

describe('i18n messages and localized content resolution', () => {
  test('defaults to English and validates supported locales', () => {
    expect(DEFAULT_LOCALE).toBe('en')
    expect(isLocale('en')).toBe(true)
    expect(isLocale('fr')).toBe(false)
    expect(isLocale(null)).toBe(false)

    const t = getMessages('en')
    expect(t.actions.check).toBe('Check')
    expect(t.actions.run).toBe('Run')
    expect(t.bottom.yourResultLabel).toBe('Your result')
    expect(t.bottom.expectedLabel).toBe('Expected')
    expect(t.path.title).toBe('Complete Beginner')
    expect(t.path.titles['learn-syntax']).toBe('Learn Syntax')
    expect(t.path.titles['keep-learning']).toBe('Keep Learning')
    expect(t.puzzles.title).toBe('Puzzles')
    expect(t.path.titles.intermediate).toBe('Intermediate')
    expect(t.status.loadingPackages).toContain('Loading packages')
    expect(t.suggestions.heading).toBe('Up next')
    expect(t.topicReview.examBadgeOpen).toContain('Topic review')
    expect(t.cards.title).toBe('Flashcards')
    expect(t.placement.title).toBe('Placement check')
    expect(t.help.feelingStuckFullExplanation).toContain('full explanation')
    expect(t.steps.callStackHeading(3)).toBe('Call stack · Depth 3')
    expect(t.lesson.keyTerm).toBe('Key term')
    expect(t.predict.checkButton).toBe('Check prediction')
    expect(t.bottom.noOutputProgram('print(...)')).not.toContain('function')
    expect(t.bottom.noOutputProgram('console.log(...)')).toContain('console.log(...)')
    expect(t.bottom.noOutputLearn('console.log(f(1))').code).toBe('console.log(f(1))')
    expect(t.placement.qKnowsLanguage('JavaScript')).toBe('Do you already know JavaScript?')
    expect(t.nav.library).toBe('Library')
    expect(t.ranks.label('SS')).toBe('Rank SS')
    expect(t.contentUpdate.lessonUpdatedBadge(2)).toBe('Lesson updated · v2')
    expect(t.contentUpdate.markSeen).toBe('Mark as seen')
  })

  test('resolves localized exercise, topic, lesson, and predict text with en fallback', () => {
    const exercise = EXERCISES.find((ex) => ex.id === 'python/lists/02-sum')!
    const english = resolveExerciseText(exercise, 'en')
    expect(english.topic).toBe('Lists')
    expect(english.title).toBe('Sum of a list')
    expect(english.taskMarkdown).toContain('sum_list')
    expect(resolveExerciseText(exercise, 'fr')).toEqual(english)

    const recursionEx = EXERCISES.find((ex) => ex.id === 'intermediate/recursion/03-factorial')!
    expect(resolveExerciseText(recursionEx, 'en').title).toBe('Recursive factorial')
    expect(resolveExerciseText(recursionEx, 'fr')).toEqual(resolveExerciseText(recursionEx, 'en'))

    const [firstTopic] = getPathTopics('python', 'complete-beginner')
    expect(resolveTopicText(firstTopic!, 'en').title).toBe('Variables')
    expect(resolveTopicText(firstTopic!, 'fr')).toEqual(resolveTopicText(firstTopic!, 'en'))

    const lesson = firstTopic!.understand[0]!
    expect(resolveLessonText(lesson, 'en').title).toBe('Names and values')
    expect(resolveLessonText(lesson, 'fr')).toEqual(resolveLessonText(lesson, 'en'))

    const predict = firstTopic!.predict[0]!
    expect(resolvePredictText(predict, 'en').title).toBe('Reassigning a name')
    expect(resolvePredictText(predict, 'fr')).toEqual(resolvePredictText(predict, 'en'))
  })
})
