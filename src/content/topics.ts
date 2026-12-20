import type { Exercise } from '../shared/exercise'
import { type LearningProgress, isTopicMastered, nextRecommendedItem } from '../shared/progress'
import type { Lesson, Topic, TopicItemRef, TopicMeta, TopicPhase } from '../shared/topic'
import { AREAS, EXERCISES, getArea } from './exercises'
import { topicFolderOf } from './files'
import { LESSONS } from './lessons'
import { PREDICTS } from './predicts'

const rawTopicFiles = import.meta.glob('../../content/*/*/topic.json', {
  eager: true,
  query: '?raw',
  import: 'default'
}) as Record<string, string>

const lessonById = new Map(LESSONS.map((lesson) => [lesson.id, lesson]))
const predictById = new Map(PREDICTS.map((predict) => [predict.id, predict]))
const exerciseById = new Map(EXERCISES.map((exercise) => [exercise.id, exercise]))

function resolveItems<T>(
  topicId: string,
  phase: string,
  names: string[],
  lookup: Map<string, T>,
  validate?: (item: T) => void
): T[] {
  return names.map((name) => {
    // A full id refers to an item of another topic, e.g. a concept lesson shared by several languages.
    const itemId = name.includes('/') ? name : `${topicId}/${name}`
    const found = lookup.get(itemId)
    if (!found) {
      throw new Error(`Topic ${topicId} references missing ${phase} item: ${itemId}`)
    }
    validate?.(found)
    return found
  })
}

export const TOPICS: readonly Topic[] = Object.entries(rawTopicFiles)
  .map(([path, raw]) => {
    const meta = JSON.parse(raw) as TopicMeta
    if (!meta.i18n?.en) {
      throw new Error(`Topic ${meta.id} is missing i18n.en in topic.json`)
    }
    const folder = topicFolderOf(path)
    const understand = resolveItems(meta.id, 'understand', meta.understand, lessonById)
    const predict = resolveItems(meta.id, 'predict', meta.predict, predictById)
    const write = resolveItems(meta.id, 'write', meta.write, exerciseById, (exercise) => {
      if (exercise.mode !== 'learn') {
        throw new Error(`Topic ${meta.id} write item ${exercise.id} must have mode "learn"`)
      }
    })
    const prove = resolveItems(meta.id, 'prove', meta.prove, exerciseById, (exercise) => {
      if (exercise.mode !== 'exam') {
        throw new Error(`Topic ${meta.id} prove item ${exercise.id} must have mode "exam"`)
      }
    })
    return {
      id: meta.id,
      folder,
      area: meta.area,
      language: meta.language,
      paths: meta.paths,
      ...(meta.pillar !== undefined ? { pillar: meta.pillar } : {}),
      ...(meta.packages !== undefined ? { packages: meta.packages } : {}),
      ...(meta.prerequisites !== undefined ? { prerequisites: meta.prerequisites } : {}),
      ...(meta.helpLink !== undefined ? { helpLink: meta.helpLink } : {}),
      i18n: meta.i18n,
      understand,
      predict,
      write,
      prove
    }
  })
  .sort((a, b) => a.id.localeCompare(b.id))

export function getPathTopics(areaId: string, pathId: string): Topic[] {
  const area = AREAS.find((candidate) => candidate.id === areaId)
  if (!area) {
    throw new Error(`Unknown area: ${areaId}`)
  }
  const order = area.paths[pathId]
  if (!order) return []
  return order.map((folder) => {
    const found = folder.includes('/')
      ? TOPICS.find((topic) => topic.id === folder)
      : TOPICS.find((topic) => topic.area === areaId && topic.folder === folder && topic.paths.includes(pathId))
    if (!found) {
      throw new Error(`Area ${areaId} path ${pathId} references missing topic folder: ${folder}`)
    }
    return found
  })
}

/** All learning paths of an area with their topics. In Advanced, each path is one subject such as Machine Learning. */
export function getAreaPaths(areaId: string): { pathId: string; topics: Topic[] }[] {
  return Object.keys(getArea(areaId)?.paths ?? {}).map((pathId) => ({ pathId, topics: getPathTopics(areaId, pathId) }))
}

export function getPathLanguage(areaId: string, pathId: string): string | undefined {
  return getPathTopics(areaId, pathId)[0]?.language
}

/** The Intermediate path to open from an area: the same path again, or the one in the language of the area. */
export function intermediatePathFrom(areaId: string, pathId?: string): string {
  const pathIds = Object.keys(getArea('intermediate')?.paths ?? {})
  if (areaId === 'intermediate' && pathId && pathIds.includes(pathId)) return pathId
  const language = getArea(areaId)?.language
  return pathIds.find((id) => getPathLanguage('intermediate', id) === language) ?? 'intermediate'
}

export function getAreaTopics(areaId: string): Topic[] {
  const area = AREAS.find((candidate) => candidate.id === areaId)
  if (!area) return []
  const seen = new Set<string>()
  const result: Topic[] = []
  for (const pathId of Object.keys(area.paths)) {
    for (const topic of getPathTopics(areaId, pathId)) {
      if (seen.has(topic.id)) continue
      seen.add(topic.id)
      result.push(topic)
    }
  }
  for (const topic of TOPICS) {
    if (topic.area !== areaId || seen.has(topic.id)) continue
    seen.add(topic.id)
    result.push(topic)
  }
  return result
}

/** Several topics can share a concept lesson; the preferred topics are searched first. */
export function findTopicByItemId(
  itemId: string,
  preferredTopics: readonly Topic[] = []
): { topic: Topic; phase: TopicPhase } | undefined {
  for (const topic of [...preferredTopics, ...TOPICS]) {
    if (topic.understand.some((item) => item.id === itemId)) return { topic, phase: 'understand' }
    if (topic.predict.some((item) => item.id === itemId)) return { topic, phase: 'predict' }
    if (topic.write.some((item) => item.id === itemId)) return { topic, phase: 'write' }
    if (topic.prove.some((item) => item.id === itemId)) return { topic, phase: 'prove' }
  }
  return undefined
}

export function findLessonById(lessonId: string): { topic: Topic; lesson: Lesson } | undefined {
  for (const topic of TOPICS) {
    const lesson = topic.understand.find((item) => item.id === lessonId)
    if (lesson) return { topic, lesson }
  }
  return undefined
}

export function nextProveExercise(topic: Topic, currentId: string): Exercise {
  if (topic.prove.length === 0) {
    throw new Error(`Topic ${topic.id} has no prove exercises`)
  }
  const index = topic.prove.findIndex((exercise) => exercise.id === currentId)
  const nextIndex = index === -1 ? 0 : (index + 1) % topic.prove.length
  return topic.prove[nextIndex]!
}

export function getNextItemInPath(
  topics: readonly Topic[],
  currentItemId: string,
  progress: LearningProgress
): TopicItemRef | null {
  const topicIndex = topics.findIndex(
    (topic) =>
      topic.understand.some((item) => item.id === currentItemId) ||
      topic.predict.some((item) => item.id === currentItemId) ||
      topic.write.some((item) => item.id === currentItemId) ||
      topic.prove.some((item) => item.id === currentItemId)
  )
  if (topicIndex === -1) return nextRecommendedItem(topics, progress)

  const topic = topics[topicIndex]!
  const afterUnderstand = () => {
    const firstPredict = topic.predict[0]
    if (firstPredict) return { topicId: topic.id, phase: 'predict' as const, itemId: firstPredict.id }
    return afterPredict()
  }
  const afterPredict = () => {
    const firstWrite = topic.write[0]
    if (firstWrite) return { topicId: topic.id, phase: 'write' as const, itemId: firstWrite.id }
    return afterWrite()
  }
  const afterWrite = (): TopicItemRef | null => {
    if (!isTopicMastered(topic, progress) && topic.prove.length > 0) {
      const openExam = topic.prove.find((exercise) => !progress.exams[exercise.id]?.submitted) ?? topic.prove[0]!
      return { topicId: topic.id, phase: 'prove', itemId: openExam.id }
    }
    return afterTopic()
  }
  const afterTopic = (): TopicItemRef | null =>
    nextRecommendedItem(topics.slice(topicIndex + 1), progress) ?? nextRecommendedItem(topics, progress)

  const uIdx = topic.understand.findIndex((item) => item.id === currentItemId)
  if (uIdx !== -1) {
    const next = topic.understand[uIdx + 1]
    return next ? { topicId: topic.id, phase: 'understand', itemId: next.id } : afterUnderstand()
  }

  const pIdx = topic.predict.findIndex((item) => item.id === currentItemId)
  if (pIdx !== -1) {
    const next = topic.predict[pIdx + 1]
    return next ? { topicId: topic.id, phase: 'predict', itemId: next.id } : afterPredict()
  }

  const wIdx = topic.write.findIndex((item) => item.id === currentItemId)
  if (wIdx !== -1) {
    const next = topic.write[wIdx + 1]
    return next ? { topicId: topic.id, phase: 'write', itemId: next.id } : afterWrite()
  }

  return afterTopic()
}
