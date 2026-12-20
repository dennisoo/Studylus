import { resolveExerciseText } from '../../shared/exercise'
import type { Locale, Messages } from '../../shared/i18n'
import { isItemUpdated, type LearningProgress } from '../../shared/progress'
import type { NextSuggestion } from '../../shared/recommendations'
import { resolveLessonText, resolvePredictText, resolveTopicText, type Topic } from '../../shared/topic'

export function StatusIcon({ kind }: { kind: 'notStarted' | 'inProgress' | 'understood' | 'mastered' | 'due' }) {
  if (kind === 'mastered') {
    return (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.2 8.4 6.5 11.7 13 4.5" />
      </svg>
    )
  }
  if (kind === 'understood') {
    return (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" />
        <path d="M5.5 8.2 7.2 9.9 10.6 6.3" />
      </svg>
    )
  }
  if (kind === 'inProgress' || kind === 'due') {
    return (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="8" cy="8" r="5" />
        <path d="M8 5v3.2l2.1 1.4" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="8" cy="8" r="5" />
    </svg>
  )
}

/** Every step of a topic in learning order, for outlines. */
export function topicOutlineItems(topic: Topic, progress: LearningProgress, locale: Locale, t: Messages) {
  return [
    ...topic.understand.map((item) => ({
      id: item.id,
      phase: 'understand' as const,
      phaseLabel: t.phases[0],
      title: resolveLessonText(item, locale).title,
      isFix: false,
      updated: isItemUpdated(item, progress, topic.id)
    })),
    ...topic.predict.map((item) => ({
      id: item.id,
      phase: 'predict' as const,
      phaseLabel: t.phases[1],
      title: resolvePredictText(item, locale).title,
      isFix: false,
      updated: isItemUpdated(item, progress, topic.id)
    })),
    ...topic.write.map((item) => ({
      id: item.id,
      phase: 'write' as const,
      phaseLabel: t.phases[2],
      title: resolveExerciseText(item, locale).title,
      isFix: item.task === 'fix',
      updated: isItemUpdated(item, progress, topic.id)
    })),
    ...topic.prove.map((item) => ({
      id: item.id,
      phase: 'prove' as const,
      phaseLabel: t.phases[3],
      title: resolveExerciseText(item, locale).title,
      isFix: false,
      updated: isItemUpdated(item, progress, topic.id)
    }))
  ]
}

export function resolveSuggestionDetails(
  suggestion: NextSuggestion,
  topics: readonly Topic[],
  locale: Locale,
  t: Messages
): { title: string; buttonLabel: string } {
  if (suggestion.kind === 'due-cards') {
    return {
      title: t.suggestions.dueCardsTitle(suggestion.cardCount ?? 0),
      buttonLabel: t.suggestions.openCards
    }
  }
  const topic = topics.find((candidate) => candidate.id === suggestion.topicId)
  const topicTitle = topic ? resolveTopicText(topic, locale).title : (suggestion.topicId ?? '')
  if (suggestion.kind === 'due-review') {
    return {
      title: t.suggestions.dueReviewTitle(topicTitle),
      buttonLabel: t.actions.startReview
    }
  }
  if (suggestion.kind === 'practice-refresh') {
    return {
      title: topicTitle,
      buttonLabel: t.actions.practiceAgain
    }
  }
  const ref = suggestion.itemRef
  let itemTitle = ''
  if (topic && ref) {
    if (ref.phase === 'understand') {
      const lesson = topic.understand.find((entry) => entry.id === ref.itemId)
      if (lesson) itemTitle = resolveLessonText(lesson, locale).title
    } else if (ref.phase === 'predict') {
      const predict = topic.predict.find((entry) => entry.id === ref.itemId)
      if (predict) itemTitle = resolvePredictText(predict, locale).title
    } else {
      const list = ref.phase === 'write' ? topic.write : topic.prove
      const exercise = list.find((entry) => entry.id === ref.itemId)
      if (exercise) itemTitle = resolveExerciseText(exercise, locale).title
    }
  }
  return {
    title: itemTitle && itemTitle !== topicTitle ? t.suggestions.continueStep(topicTitle, itemTitle) : topicTitle,
    buttonLabel: t.suggestions.continueButton
  }
}
