import {
  getDueTopics,
  isTopicMastered,
  isTopicUnderstood,
  type LearningProgress,
  pickReviewExercise
} from './progress'
import type { Topic, TopicItemRef } from './topic'

export type SuggestionKind =
  | 'continue-topic'
  | 'due-review'
  | 'next-topic'
  | 'practice-refresh'
  | 'due-cards'

export interface NextSuggestion {
  kind: SuggestionKind
  areaId: string
  pathId: string
  topicId?: string
  itemRef?: TopicItemRef
  isTopicReview?: boolean
  cardCount?: number
}

export interface NextSuggestionParams {
  areaId: string
  pathId: string
  pathTopics: readonly Topic[]
  allAreaTopics: readonly Topic[]
  progress: LearningProgress
  currentItemId?: string
  currentTopicId?: string
  dueCardCount?: number
  nowMs?: number
}

export function arePrerequisitesMet(
  topic: Topic,
  topicsById: Map<string, Topic>,
  progress: LearningProgress
): boolean {
  const prereqs = topic.prerequisites ?? []
  return prereqs.every((prereqId) => {
    const target = topicsById.get(prereqId)
    if (!target) return true
    return isTopicMastered(target, progress) || isTopicUnderstood(target, progress)
  })
}

function firstOpenItemRef(topic: Topic, progress: LearningProgress): TopicItemRef | null {
  for (const lesson of topic.understand) {
    if (!progress.items[lesson.id]?.completed) {
      return { topicId: topic.id, phase: 'understand', itemId: lesson.id }
    }
  }
  for (const predict of topic.predict) {
    if (!progress.items[predict.id]?.completed) {
      return { topicId: topic.id, phase: 'predict', itemId: predict.id }
    }
  }
  for (const exercise of topic.write) {
    if (!progress.items[exercise.id]?.completed) {
      return { topicId: topic.id, phase: 'write', itemId: exercise.id }
    }
  }
  if (!isTopicMastered(topic, progress) && topic.prove.length > 0) {
    const openExam = topic.prove.find((exercise) => !progress.exams[exercise.id]?.submitted) ?? topic.prove[0]!
    return { topicId: topic.id, phase: 'prove', itemId: openExam.id }
  }
  return null
}

function nextStepInSameTopic(
  topic: Topic,
  currentItemId: string,
  progress: LearningProgress
): TopicItemRef | null {
  const uIdx = topic.understand.findIndex((item) => item.id === currentItemId)
  const pIdx = topic.predict.findIndex((item) => item.id === currentItemId)
  const wIdx = topic.write.findIndex((item) => item.id === currentItemId)

  if (uIdx === -1 && pIdx === -1 && wIdx === -1) return null

  if (uIdx !== -1) {
    const nextUnderstand = topic.understand.slice(uIdx + 1).find((item) => !progress.items[item.id]?.completed)
    if (nextUnderstand) return { topicId: topic.id, phase: 'understand', itemId: nextUnderstand.id }
  }

  if (uIdx !== -1 || pIdx !== -1) {
    const startPredict = pIdx !== -1 ? pIdx + 1 : 0
    const nextPredict = topic.predict.slice(startPredict).find((item) => !progress.items[item.id]?.completed)
    if (nextPredict) return { topicId: topic.id, phase: 'predict', itemId: nextPredict.id }
  }

  const startWrite = wIdx !== -1 ? wIdx + 1 : 0
  const nextWrite =
    topic.write.slice(startWrite).find((item) => !progress.items[item.id]?.completed) ??
    topic.write.find((item) => item.id !== currentItemId && !progress.items[item.id]?.completed)
  if (nextWrite) return { topicId: topic.id, phase: 'write', itemId: nextWrite.id }

  if (!isTopicMastered(topic, progress) && topic.prove.length > 0) {
    const openExam = topic.prove.find((exercise) => !progress.exams[exercise.id]?.submitted) ?? topic.prove[0]!
    return { topicId: topic.id, phase: 'prove', itemId: openExam.id }
  }
  return null
}

function hasAnyActivityInTopic(topic: Topic, progress: LearningProgress): boolean {
  return (
    topic.understand.some((item) => progress.items[item.id]?.completed === true) ||
    topic.predict.some((item) => progress.items[item.id]?.completed === true) ||
    topic.write.some((item) => progress.items[item.id]?.completed === true) ||
    topic.prove.some((item) => Boolean(progress.exams[item.id]?.submitted))
  )
}

/** Picks the best next study step: finish current topic, handle due spaced reviews, start next ready topic, or refresh. */
export function getNextSuggestion({
  areaId,
  pathId,
  pathTopics,
  allAreaTopics,
  progress,
  currentItemId,
  currentTopicId,
  dueCardCount = 0,
  nowMs = Date.now()
}: NextSuggestionParams): NextSuggestion | null {
  if (currentItemId) {
    const activeTopic = pathTopics.find(
      (topic) =>
        topic.understand.some((item) => item.id === currentItemId) ||
        topic.predict.some((item) => item.id === currentItemId) ||
        topic.write.some((item) => item.id === currentItemId)
    )
    if (activeTopic && !isTopicMastered(activeTopic, progress) && !isTopicUnderstood(activeTopic, progress)) {
      const sameTopicNext = nextStepInSameTopic(activeTopic, currentItemId, progress)
      if (sameTopicNext) {
        return {
          kind: 'continue-topic',
          areaId,
          pathId,
          topicId: activeTopic.id,
          itemRef: sameTopicNext
        }
      }
    }
  }

  const pathDue = getDueTopics(pathTopics, progress, nowMs)
  const areaDue = pathId === 'keep-learning' ? getDueTopics(allAreaTopics, progress, nowMs) : []
  const duePool = pathDue.length > 0 ? pathDue : areaDue
  if (duePool.length > 0) {
    const dueTopic = duePool.find((topic) => topic.id !== currentTopicId) ?? duePool[0]!
    if (dueTopic.prove.length > 0) {
      const exam = pickReviewExercise(dueTopic, progress)
      const inPath = pathTopics.includes(dueTopic)
      return {
        kind: 'due-review',
        areaId: inPath ? areaId : dueTopic.area,
        pathId: inPath ? pathId : (dueTopic.paths[0] ?? pathId),
        topicId: dueTopic.id,
        itemRef: { topicId: dueTopic.id, phase: 'prove', itemId: exam.id },
        isTopicReview: true
      }
    }
  }

  const topicsById = new Map<string, Topic>()
  for (const topic of allAreaTopics) topicsById.set(topic.id, topic)
  for (const topic of pathTopics) topicsById.set(topic.id, topic)

  const openTopics = pathTopics.filter(
    (topic) => !isTopicMastered(topic, progress) && !isTopicUnderstood(topic, progress)
  )
  if (openTopics.length > 0) {
    const inProgress = openTopics.filter((topic) => hasAnyActivityInTopic(topic, progress))
    const chosen =
      inProgress.find((topic) => topic.id !== currentTopicId) ??
      inProgress[0] ??
      openTopics.find(
        (topic) => !hasAnyActivityInTopic(topic, progress) && arePrerequisitesMet(topic, topicsById, progress)
      ) ??
      openTopics[0]!
    const itemRef = firstOpenItemRef(chosen, progress)
    if (itemRef) {
      return {
        kind: 'next-topic',
        areaId,
        pathId,
        topicId: chosen.id,
        itemRef
      }
    }
  }

  const masteredTopics = pathTopics.filter((topic) => isTopicMastered(topic, progress) && topic.prove.length > 0)
  if (masteredTopics.length > 0) {
    const others = masteredTopics.filter((topic) => topic.id !== currentTopicId)
    const pool = others.length > 0 ? others : masteredTopics
    const sorted = [...pool].sort((a, b) => {
      const ra = progress.reviews[a.id]
      const rb = progress.reviews[b.id]
      const ta = ra ? Date.parse(ra.nextReviewAt) : 0
      const tb = rb ? Date.parse(rb.nextReviewAt) : 0
      return ta - tb
    })
    const target = sorted[0]!
    const exam = pickReviewExercise(target, progress)
    return {
      kind: 'practice-refresh',
      areaId,
      pathId,
      topicId: target.id,
      itemRef: { topicId: target.id, phase: 'prove', itemId: exam.id },
      isTopicReview: true
    }
  }

  if (dueCardCount > 0) {
    return {
      kind: 'due-cards',
      areaId,
      pathId,
      cardCount: dueCardCount
    }
  }

  const fallback = pathTopics.find((topic) => topic.prove.length > 0)
  if (fallback) {
    const exam = pickReviewExercise(fallback, progress)
    return {
      kind: 'practice-refresh',
      areaId,
      pathId,
      topicId: fallback.id,
      itemRef: { topicId: fallback.id, phase: 'prove', itemId: exam.id },
      isTopicReview: true
    }
  }

  return null
}
