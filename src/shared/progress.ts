import type { EditorMode, Exercise } from './exercise'
import { type MockExamResult, sanitizeMockExams } from './mockExam'
import type { PlacementResult } from './placement'
import { betterRank, isRank, type Rank, rankFor, studyDayKey } from './ranks'
import { type CardRating, isReviewDue, type ReviewState, scheduleReview } from './srs'
import { DEFAULT_CONTENT_VERSION, getContentVersion, type Topic, type TopicItemRef } from './topic'

/** 2: drafts and solutions can have several files (draftFiles, solutions). Older versions are migrated on load. */
export const PROGRESS_SCHEMA_VERSION = 2
/** Passed solutions kept per item, newest first. */
export const MAX_SAVED_SOLUTIONS = 10
export const MAX_PROGRESS_BYTES = 2_000_000
export const MAX_NAME_LENGTH = 40
export const MAX_STUDY_DAYS = 120
/** A 256 px picture as a data URL is about 30 kB. */
const MAX_PICTURE_LENGTH = 300_000

export const PROGRESS_CHANNELS = {
  exportFile: 'progress:export',
  importFile: 'progress:import'
} as const

export interface ProgressExportResult {
  status: 'saved' | 'canceled'
}

export type ProgressImportResult =
  | { status: 'loaded'; content: string }
  | { status: 'canceled' }
  | { status: 'too-large' }

export interface ItemProgress {
  completed: boolean
  completedAt?: string
  completedVersion?: number
  attempts: number
  /** The main file as the learner left it. */
  draft?: string
  /** The learner's other editable files by name, only for exercises with several files. */
  draftFiles?: Record<string, string>
  /** Passed solutions, newest first, kept apart from the draft. */
  solutions?: SavedSolution[]
  /** The best rank so far. Missing for lessons, predictions, cards and everything passed before ranks existed. */
  rank?: Rank
  /** Failed checks and hints of the current attempt. Missing: this attempt earns no rank. */
  slips?: number
}

export interface Profile {
  weeklyGoal?: number
  name?: string
  /** A small picture as a data URL. */
  picture?: string
  /** One of the built-in figures. Shown instead of the picture. */
  avatar?: string
  /** The color behind figures and transparent pictures, as #rrggbb. */
  background?: string
  /** The introduction was finished or skipped. */
  introSeen?: boolean
}

export interface SavedSolution {
  savedAt: string
  contentVersion: number
  code: string
  files?: Record<string, string>
}

/** The learner's code: the main file and, for exercises with several files, the other editable files. */
export interface CodeState {
  code: string
  files?: Record<string, string>
}

// Compared entry by entry: after an import the keys may come in another order.
const sameFiles = (a: Record<string, string> = {}, b: Record<string, string> = {}) =>
  Object.keys(a).length === Object.keys(b).length && Object.entries(a).every(([name, text]) => b[name] === text)

const hasFiles = (files: Record<string, string> | undefined): files is Record<string, string> =>
  files !== undefined && Object.keys(files).length > 0

/** Keeps a passed solution unless it equals the newest one. */
export function addSolution(
  previous: SavedSolution[] | undefined,
  solution: CodeState,
  contentVersion: number,
  now: string
): SavedSolution[] {
  const newest = previous?.[0]
  if (newest && newest.code === solution.code && sameFiles(newest.files, solution.files)) return previous
  const entry: SavedSolution = {
    savedAt: now,
    contentVersion,
    code: solution.code,
    ...(hasFiles(solution.files) ? { files: { ...solution.files } } : {})
  }
  return [entry, ...(previous ?? [])].slice(0, MAX_SAVED_SOLUTIONS)
}

export interface ExamState {
  submitted: boolean
  passed: boolean
}

export interface LearningProgress {
  version: typeof PROGRESS_SCHEMA_VERSION
  activeArea: string
  activePath: string
  cardDefaultMode: EditorMode
  lastItemId?: string
  items: Record<string, ItemProgress>
  exams: Record<string, ExamState>
  understoodTopics: Record<string, string>
  reviews: Record<string, ReviewState>
  seenVersions: Record<string, number>
  placement?: PlacementResult
  profile?: Profile
  /** Seconds spent in the app per local day (YYYY-MM-DD), the newest MAX_STUDY_DAYS days. */
  studySeconds?: Record<string, number>
  /** XP of all mock exams. Kept apart from the results, which only keep the newest ones. */
  examXp?: number
  /** Mock exam results, newest first. */
  mockExams?: MockExamResult[]
}

export interface TopicProgressSummary {
  understandDone: number
  understandTotal: number
  predictDone: number
  predictTotal: number
  writeDone: number
  writeTotal: number
  proveDone: number
  mastered: boolean
  understood: boolean
}

export interface PathProgressSummary {
  topicsMastered: number
  topicsUnderstood: number
  topicsTotal: number
  stepsDone: number
  stepsTotal: number
}

export function createEmptyProgress(
  activePath = 'complete-beginner',
  activeArea = 'python'
): LearningProgress {
  return {
    version: PROGRESS_SCHEMA_VERSION,
    activeArea,
    activePath,
    cardDefaultMode: 'exam',
    items: {},
    exams: {},
    understoodTopics: {},
    reviews: {},
    seenVersions: {}
  }
}

/** What every change to an item has to carry along. An exercise nobody has passed yet starts with no slips. */
const rankFields = (prev: ItemProgress | undefined): Pick<ItemProgress, 'rank' | 'slips'> => {
  const slips = prev?.slips ?? (prev?.completed ? undefined : 0)
  return {
    ...(prev?.rank !== undefined ? { rank: prev.rank } : {}),
    ...(slips !== undefined ? { slips } : {})
  }
}

/** A failed check or an opened hint. */
export function countSlip(progress: LearningProgress, itemId: string): LearningProgress {
  const prev = progress.items[itemId]
  const { slips } = rankFields(prev)
  if (slips === undefined) return progress
  return {
    ...progress,
    items: {
      ...progress.items,
      [itemId]: { ...(prev ?? { completed: false, attempts: 0 }), slips: slips + 1 }
    }
  }
}

/** Starting over from the empty exercise: once it is passed, the next attempt can earn a better rank. */
export function startOver(progress: LearningProgress, itemId: string): LearningProgress {
  const prev = progress.items[itemId]
  if (!prev?.completed || prev.slips === 0) return progress
  return { ...progress, items: { ...progress.items, [itemId]: { ...prev, slips: 0 } } }
}

/** Keeps only plausible days: a valid date key and 0 to 24 h of whole seconds. Newest MAX_STUDY_DAYS days. */
export function sanitizeStudySeconds(value: unknown): Record<string, number> | undefined {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined
  const days = Object.entries(value)
    .filter(
      ([day, seconds]) =>
        /^\d{4}-\d{2}-\d{2}$/.test(day) &&
        typeof seconds === 'number' &&
        Number.isInteger(seconds) &&
        seconds > 0 &&
        seconds <= 86_400
    )
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .slice(0, MAX_STUDY_DAYS)
  return days.length > 0 ? Object.fromEntries(days) : undefined
}

/** Adds time spent in the app to today. A day never holds more than 24 h. */
export function addStudyTime(progress: LearningProgress, seconds: number, now = new Date()): LearningProgress {
  const add = Math.floor(seconds)
  if (!(add > 0)) return progress
  const day = studyDayKey(now)
  const studySeconds = sanitizeStudySeconds({
    ...progress.studySeconds,
    [day]: Math.min(86_400, (progress.studySeconds?.[day] ?? 0) + add)
  })
  return { ...progress, ...(studySeconds ? { studySeconds } : {}) }
}

/** The rank of the attempt that just passed. Only the best rank is kept. */
export function rateAttempt(
  progress: LearningProgress,
  itemId: string,
  mode: EditorMode,
  hasRemark: boolean,
  retrying = false
): { progress: LearningProgress; rank?: Rank } {
  const prev = progress.items[itemId]
  if (!prev?.completed || prev.slips === undefined) return { progress }
  const rank = rankFor(mode, (retrying ? 0 : prev.slips) + (hasRemark ? 1 : 0))
  const best = betterRank(prev.rank, rank)
  return {
    rank,
    progress: best === prev.rank ? progress : { ...progress, items: { ...progress.items, [itemId]: { ...prev, rank: best } } }
  }
}

export function markItemCompleted(
  progress: LearningProgress,
  itemId: string,
  now = new Date().toISOString(),
  contentVersion = DEFAULT_CONTENT_VERSION,
  solution?: CodeState
): LearningProgress {
  const prev = progress.items[itemId]
  const solutions = solution ? addSolution(prev?.solutions, solution, contentVersion, now) : prev?.solutions
  return {
    ...progress,
    lastItemId: itemId,
    items: {
      ...progress.items,
      [itemId]: {
        ...prev,
        ...(solution ? rankFields(prev) : {}),
        completed: true,
        completedAt: prev?.completedAt ?? now,
        completedVersion: contentVersion,
        attempts: (prev?.attempts ?? 0) + 1,
        ...(solutions !== undefined ? { solutions } : {})
      }
    },
    seenVersions: {
      ...progress.seenVersions,
      [itemId]: Math.max(progress.seenVersions[itemId] ?? 0, contentVersion)
    }
  }
}

export function saveItemDraft(
  progress: LearningProgress,
  itemId: string,
  draft: string,
  draftFiles?: Record<string, string>
): LearningProgress {
  const prev = progress.items[itemId]
  if (prev?.draft === draft && sameFiles(prev.draftFiles, draftFiles) && progress.lastItemId === itemId) return progress
  return {
    ...progress,
    lastItemId: itemId,
    items: {
      ...progress.items,
      [itemId]: {
        completed: prev?.completed ?? false,
        ...(prev?.completedAt !== undefined ? { completedAt: prev.completedAt } : {}),
        ...(prev?.completedVersion !== undefined ? { completedVersion: prev.completedVersion } : {}),
        attempts: prev?.attempts ?? 0,
        draft,
        ...(hasFiles(draftFiles) ? { draftFiles: { ...draftFiles } } : {}),
        ...(prev?.solutions !== undefined ? { solutions: prev.solutions } : {}),
        ...(prev?.rank !== undefined ? { rank: prev.rank } : {}),
        ...(prev?.slips !== undefined ? { slips: prev.slips } : {})
      }
    }
  }
}

export function recordExamSubmission(
  progress: LearningProgress,
  exerciseId: string,
  passed: boolean,
  draft: string,
  now = new Date().toISOString(),
  contentVersion = DEFAULT_CONTENT_VERSION,
  draftFiles?: Record<string, string>
): LearningProgress {
  const prev = progress.items[exerciseId]
  const solutions = passed
    ? addSolution(prev?.solutions, { code: draft, ...(draftFiles ? { files: draftFiles } : {}) }, contentVersion, now)
    : prev?.solutions
  const completed = (prev?.completed ?? false) || passed
  const completedAt = prev?.completedAt ?? (passed ? now : undefined)
  const completedVersion = passed ? contentVersion : prev?.completedVersion
  return {
    ...progress,
    lastItemId: exerciseId,
    items: {
      ...progress.items,
      [exerciseId]: {
        completed,
        ...(completedAt !== undefined ? { completedAt } : {}),
        ...(completedVersion !== undefined ? { completedVersion } : {}),
        attempts: (prev?.attempts ?? 0) + 1,
        draft,
        ...(hasFiles(draftFiles) ? { draftFiles: { ...draftFiles } } : {}),
        ...(solutions !== undefined ? { solutions } : {}),
        ...rankFields(prev)
      }
    },
    exams: {
      ...progress.exams,
      [exerciseId]: {
        submitted: true,
        passed
      }
    },
    ...(passed
      ? {
          seenVersions: {
            ...progress.seenVersions,
            [exerciseId]: Math.max(progress.seenVersions[exerciseId] ?? 0, contentVersion)
          }
        }
      : {})
  }
}

export function clearExamSubmission(progress: LearningProgress, exerciseId: string): LearningProgress {
  const prev = progress.items[exerciseId]
  const nextExams = { ...progress.exams }
  delete nextExams[exerciseId]
  const nextItems = { ...progress.items }
  if (prev) {
    nextItems[exerciseId] = {
      completed: prev.completed,
      ...(prev.completedAt !== undefined ? { completedAt: prev.completedAt } : {}),
      ...(prev.completedVersion !== undefined ? { completedVersion: prev.completedVersion } : {}),
      attempts: prev.attempts,
      ...(prev.solutions !== undefined ? { solutions: prev.solutions } : {}),
      ...rankFields(prev),
      ...(prev.completed ? { slips: 0 } : {})
    }
  }
  return {
    ...progress,
    items: nextItems,
    exams: nextExams
  }
}

export function markTopicUnderstood(
  progress: LearningProgress,
  topicId: string,
  now = new Date().toISOString(),
  itemVersions?: Record<string, number>
): LearningProgress {
  if (progress.understoodTopics[topicId]) return progress
  let nextSeen = progress.seenVersions
  if (itemVersions) {
    nextSeen = { ...progress.seenVersions }
    for (const [id, ver] of Object.entries(itemVersions)) {
      nextSeen[id] = Math.max(nextSeen[id] ?? 0, ver)
    }
  }
  return {
    ...progress,
    understoodTopics: {
      ...progress.understoodTopics,
      [topicId]: now
    },
    seenVersions: nextSeen
  }
}

export function unmarkTopicUnderstood(progress: LearningProgress, topicId: string): LearningProgress {
  if (!progress.understoodTopics[topicId]) return progress
  const next = { ...progress.understoodTopics }
  delete next[topicId]
  return {
    ...progress,
    understoodTopics: next
  }
}

export function setActivePath(progress: LearningProgress, activeArea: string, activePath: string): LearningProgress {
  if (progress.activeArea === activeArea && progress.activePath === activePath) return progress
  return {
    ...progress,
    activeArea,
    activePath
  }
}

export function setCardDefaultMode(progress: LearningProgress, mode: EditorMode): LearningProgress {
  if (progress.cardDefaultMode === mode) return progress
  return {
    ...progress,
    cardDefaultMode: mode
  }
}

export function recordCardReview(
  progress: LearningProgress,
  cardId: string,
  rating: CardRating,
  mode: EditorMode,
  draft: string,
  nowMs = Date.now(),
  contentVersion = DEFAULT_CONTENT_VERSION
): LearningProgress {
  const prevItem = progress.items[cardId]
  const nextReview = scheduleReview(progress.reviews[cardId], rating, mode, nowMs)
  const completed = (prevItem?.completed ?? false) || rating !== 'again'
  const completedAt = prevItem?.completedAt ?? (completed ? nextReview.lastReviewedAt : undefined)
  const completedVersion = rating !== 'again' ? contentVersion : prevItem?.completedVersion
  return {
    ...progress,
    lastItemId: cardId,
    items: {
      ...progress.items,
      [cardId]: {
        completed,
        ...(completedAt !== undefined ? { completedAt } : {}),
        ...(completedVersion !== undefined ? { completedVersion } : {}),
        attempts: (prevItem?.attempts ?? 0) + 1,
        draft,
        ...(prevItem?.solutions !== undefined ? { solutions: prevItem.solutions } : {})
      }
    },
    reviews: {
      ...progress.reviews,
      [cardId]: nextReview
    },
    ...(rating !== 'again'
      ? {
          seenVersions: {
            ...progress.seenVersions,
            [cardId]: Math.max(progress.seenVersions[cardId] ?? 0, contentVersion)
          }
        }
      : {})
  }
}

export function acknowledgeItemUpdate(
  progress: LearningProgress,
  itemId: string,
  contentVersion: number
): LearningProgress {
  if ((progress.seenVersions[itemId] ?? 0) >= contentVersion) return progress
  return {
    ...progress,
    seenVersions: {
      ...progress.seenVersions,
      [itemId]: contentVersion
    }
  }
}

export function getTopicItemVersions(topic: Topic): Record<string, number> {
  const versions: Record<string, number> = {}
  for (const item of [...topic.understand, ...topic.predict, ...topic.write, ...topic.prove]) {
    versions[item.id] = getContentVersion(item)
  }
  return versions
}

export function isItemUpdated(
  item: { id: string; contentVersion?: number },
  progress: LearningProgress,
  topicId?: string
): boolean {
  const version = getContentVersion(item)
  const entry = progress.items[item.id]
  const hasCompleted = Boolean(entry?.completed)
  const topicUnderstood = Boolean(topicId && progress.understoodTopics[topicId])
  if (!hasCompleted && !topicUnderstood) return false
  const seen = progress.seenVersions[item.id]
  const baseline = hasCompleted ? (entry?.completedVersion ?? DEFAULT_CONTENT_VERSION) : DEFAULT_CONTENT_VERSION
  const acknowledged = seen !== undefined ? Math.max(baseline, seen) : baseline
  return version > acknowledged
}

export function getTopicUpdatedItems(topic: Topic, progress: LearningProgress): TopicItemRef[] {
  const updated: TopicItemRef[] = []
  for (const item of topic.understand) {
    if (isItemUpdated(item, progress, topic.id)) {
      updated.push({ topicId: topic.id, phase: 'understand', itemId: item.id })
    }
  }
  for (const item of topic.predict) {
    if (isItemUpdated(item, progress, topic.id)) {
      updated.push({ topicId: topic.id, phase: 'predict', itemId: item.id })
    }
  }
  for (const item of topic.write) {
    if (isItemUpdated(item, progress, topic.id)) {
      updated.push({ topicId: topic.id, phase: 'write', itemId: item.id })
    }
  }
  for (const item of topic.prove) {
    if (isItemUpdated(item, progress, topic.id)) {
      updated.push({ topicId: topic.id, phase: 'prove', itemId: item.id })
    }
  }
  return updated
}

export function countUpdatedTopics(topics: readonly Topic[], progress: LearningProgress): number {
  return topics.filter((topic) => getTopicUpdatedItems(topic, progress).length > 0).length
}

export function savePlacementResult(progress: LearningProgress, placement: PlacementResult): LearningProgress {
  // The last step belongs to the old start: Home would keep following it.
  const { lastItemId: _last, ...rest } = progress
  return {
    ...rest,
    activeArea: placement.areaId,
    activePath: placement.pathId,
    placement
  }
}

export function recordTopicReview(
  progress: LearningProgress,
  topicId: string,
  exerciseId: string,
  rating: CardRating,
  nowMs = Date.now()
): LearningProgress {
  const nextReview = scheduleReview(progress.reviews[topicId], rating, 'exam', nowMs)
  return {
    ...progress,
    reviews: {
      ...progress.reviews,
      [topicId]: {
        ...nextReview,
        lastExerciseId: exerciseId
      }
    }
  }
}

export function isTopicReviewDue(
  topic: Topic,
  progress: LearningProgress,
  nowMs = Date.now()
): boolean {
  const state = progress.reviews[topic.id]
  return isTopicMastered(topic, progress) && state !== undefined && isReviewDue(state, nowMs)
}

export function pickReviewExercise(topic: Topic, progress: LearningProgress): Exercise {
  if (topic.prove.length === 0) {
    throw new Error(`Topic ${topic.id} has no prove exercises`)
  }
  const lastId = progress.reviews[topic.id]?.lastExerciseId
  if (!lastId) return topic.prove[0]!
  const idx = topic.prove.findIndex((exercise) => exercise.id === lastId)
  return idx === -1 ? topic.prove[0]! : topic.prove[(idx + 1) % topic.prove.length]!
}

export function getDueTopics(
  topics: readonly Topic[],
  progress: LearningProgress,
  nowMs = Date.now()
): Topic[] {
  return topics
    .filter((topic) => isTopicReviewDue(topic, progress, nowMs))
    .sort(
      (a, b) =>
        Date.parse(progress.reviews[a.id]!.nextReviewAt) -
        Date.parse(progress.reviews[b.id]!.nextReviewAt)
    )
}

export function hasLearningActivity(progress: LearningProgress): boolean {
  return (
    Object.keys(progress.items).length > 0 ||
    Object.keys(progress.reviews).length > 0 ||
    Object.keys(progress.understoodTopics).length > 0 ||
    Boolean(progress.placement)
  )
}

export function isTopicMastered(topic: Topic, progress: LearningProgress): boolean {
  return topic.prove.some((exercise) => progress.items[exercise.id]?.completed === true)
}

export function isTopicUnderstood(topic: Topic, progress: LearningProgress): boolean {
  return !isTopicMastered(topic, progress) && Boolean(progress.understoodTopics[topic.id])
}

export function topicProgressSummary(topic: Topic, progress: LearningProgress): TopicProgressSummary {
  const countDone = (items: readonly { id: string }[]) =>
    items.filter((item) => progress.items[item.id]?.completed === true).length
  const mastered = isTopicMastered(topic, progress)
  const understood = !mastered && Boolean(progress.understoodTopics[topic.id])
  return {
    understandDone: countDone(topic.understand),
    understandTotal: topic.understand.length,
    predictDone: countDone(topic.predict),
    predictTotal: topic.predict.length,
    writeDone: countDone(topic.write),
    writeTotal: topic.write.length,
    proveDone: mastered ? 1 : 0,
    mastered,
    understood
  }
}

export function pathProgressSummary(topics: readonly Topic[], progress: LearningProgress): PathProgressSummary {
  let topicsMastered = 0
  let topicsUnderstood = 0
  let stepsDone = 0
  let stepsTotal = 0
  for (const topic of topics) {
    const summary = topicProgressSummary(topic, progress)
    const topicTotal = summary.understandTotal + summary.predictTotal + summary.writeTotal + 1
    if (summary.mastered) {
      topicsMastered += 1
      stepsDone += topicTotal
    } else if (summary.understood) {
      topicsUnderstood += 1
      stepsDone += topicTotal
    } else {
      stepsDone += summary.understandDone + summary.predictDone + summary.writeDone
    }
    stepsTotal += topicTotal
  }
  return {
    topicsMastered,
    topicsUnderstood,
    topicsTotal: topics.length,
    stepsDone,
    stepsTotal
  }
}

/** Counts each group of topics as one: it is mastered once all its topics are. */
export function groupedProgressSummary(
  groups: readonly (readonly Topic[])[],
  progress: LearningProgress
): PathProgressSummary {
  const parts = groups.map((topics) => pathProgressSummary(topics, progress))
  return {
    ...pathProgressSummary(groups.flat(), progress),
    topicsMastered: parts.filter((part) => part.topicsMastered === part.topicsTotal).length,
    topicsUnderstood: parts.filter(
      (part) => part.topicsUnderstood > 0 && part.topicsMastered + part.topicsUnderstood === part.topicsTotal
    ).length,
    topicsTotal: groups.length
  }
}

export function nextRecommendedItem(topics: readonly Topic[], progress: LearningProgress): TopicItemRef | null {
  for (const topic of topics) {
    if (isTopicMastered(topic, progress) || isTopicUnderstood(topic, progress)) continue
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
  }
  return null
}

/** The topic a placement chose for this path, as long as nothing in the path is done. */
export function placedTopic(
  topics: readonly Topic[],
  progress: LearningProgress,
  areaId: string,
  pathId: string
): Topic | undefined {
  const { placement } = progress
  if (placement?.areaId !== areaId || placement.pathId !== pathId) return undefined
  if (pathProgressSummary(topics, progress).stepsDone > 0) return undefined
  return topics.find((topic) => topic.folder === placement.topicFolder)
}

/** The step to start or go on with: in the placed topic first, else the first open one of the path. */
export function nextStartItem(
  topics: readonly Topic[],
  progress: LearningProgress,
  areaId: string,
  pathId: string
): TopicItemRef | null {
  const placed = placedTopic(topics, progress, areaId, pathId)
  return (placed && nextRecommendedItem([placed], progress)) ?? nextRecommendedItem(topics, progress)
}

export function serializeProgress(progress: LearningProgress): string {
  return `${JSON.stringify(
    {
      app: 'studylus',
      version: PROGRESS_SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      progress
    },
    null,
    2
  )}\n`
}

const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Brings saved progress of an older format version to the current one, step by step. Anything that is not an
 * object with a known version comes back unchanged and fails the checks of the caller.
 */
export function upgradeProgress(value: unknown): unknown {
  if (!isRecord(value)) return value
  let current = value
  // 1 -> 2: only new optional fields (draftFiles, solutions).
  if (current.version === 1) current = { ...current, version: 2 }
  return current
}

function isFileRecord(value: unknown): value is Record<string, string> {
  return (
    isRecord(value) && Object.entries(value).every(([name, content]) => !UNSAFE_KEYS.has(name) && typeof content === 'string')
  )
}

function isSavedSolution(value: unknown): value is SavedSolution {
  return (
    isRecord(value) &&
    typeof value.savedAt === 'string' &&
    typeof value.contentVersion === 'number' &&
    Number.isInteger(value.contentVersion) &&
    value.contentVersion >= 1 &&
    typeof value.code === 'string' &&
    (value.files === undefined || isFileRecord(value.files))
  )
}

function parseProfile(value: unknown): Profile {
  if (
    !isRecord(value) ||
    (value.name !== undefined && (typeof value.name !== 'string' || value.name.length > MAX_NAME_LENGTH)) ||
    (value.picture !== undefined && !isPicture(value.picture)) ||
    (value.avatar !== undefined && !(typeof value.avatar === 'string' && /^[a-z]{1,20}$/.test(value.avatar))) ||
    (value.background !== undefined && !(typeof value.background === 'string' && /^#[0-9a-f]{6}$/.test(value.background))) ||
    (value.weeklyGoal !== undefined && (typeof value.weeklyGoal !== 'number' ||
      !Number.isInteger(value.weeklyGoal) || value.weeklyGoal < 1 || value.weeklyGoal > 7)) ||
    (value.introSeen !== undefined && typeof value.introSeen !== 'boolean')
  ) {
    throw new Error('Malformed profile in progress file.')
  }
  return {
    ...(value.name !== undefined ? { name: value.name as string } : {}),
    ...(value.picture !== undefined ? { picture: value.picture as string } : {}),
    ...(value.avatar !== undefined ? { avatar: value.avatar as string } : {}),
    ...(value.background !== undefined ? { background: value.background as string } : {}),
    ...(value.weeklyGoal !== undefined ? { weeklyGoal: value.weeklyGoal } : {}),
    ...(value.introSeen !== undefined ? { introSeen: value.introSeen as boolean } : {})
  }
}

/** Only raster pictures inside the file: never an address, and no SVG. */
const isPicture = (value: unknown): value is string =>
  typeof value === 'string' &&
  value.length <= MAX_PICTURE_LENGTH &&
  /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(value)

export function parseProgressImport(raw: string): LearningProgress {
  if (typeof raw !== 'string' || raw.length > MAX_PROGRESS_BYTES) {
    throw new Error('Progress file is empty or exceeds the maximum allowed size.')
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new Error('Progress file is not valid JSON.')
  }
  if (
    !isRecord(parsed) ||
    parsed.app !== 'studylus' ||
    typeof parsed.version !== 'number' ||
    parsed.version > PROGRESS_SCHEMA_VERSION ||
    parsed.version !== (isRecord(parsed.progress) ? parsed.progress.version : undefined)
  ) {
    throw new Error('Unsupported progress file format or version.')
  }
  const body = upgradeProgress(parsed.progress)
  if (
    !isRecord(body) ||
    body.version !== PROGRESS_SCHEMA_VERSION ||
    typeof body.activePath !== 'string' ||
    body.activePath.length === 0 ||
    (body.lastItemId !== undefined && typeof body.lastItemId !== 'string') ||
    !isRecord(body.items) ||
    !isRecord(body.exams)
  ) {
    throw new Error('Invalid progress data inside import file.')
  }

  const items: Record<string, ItemProgress> = {}
  for (const [id, entry] of Object.entries(body.items)) {
    if (UNSAFE_KEYS.has(id) || !isRecord(entry)) {
      throw new Error(`Invalid item progress entry for ${id}.`)
    }
    if (
      typeof entry.completed !== 'boolean' ||
      typeof entry.attempts !== 'number' ||
      !Number.isInteger(entry.attempts) ||
      entry.attempts < 0 ||
      (entry.completedAt !== undefined && typeof entry.completedAt !== 'string') ||
      (entry.completedVersion !== undefined &&
        (typeof entry.completedVersion !== 'number' ||
          !Number.isInteger(entry.completedVersion) ||
          entry.completedVersion < 1)) ||
      (entry.draft !== undefined && typeof entry.draft !== 'string') ||
      (entry.draftFiles !== undefined && !isFileRecord(entry.draftFiles)) ||
      (entry.solutions !== undefined &&
        (!Array.isArray(entry.solutions) ||
          entry.solutions.length > MAX_SAVED_SOLUTIONS ||
          !entry.solutions.every(isSavedSolution))) ||
      (entry.rank !== undefined && !isRank(entry.rank)) ||
      (entry.slips !== undefined &&
        (typeof entry.slips !== 'number' || !Number.isInteger(entry.slips) || entry.slips < 0))
    ) {
      throw new Error(`Malformed item progress fields for ${id}.`)
    }
    items[id] = {
      completed: entry.completed,
      attempts: entry.attempts,
      ...(entry.completedAt !== undefined ? { completedAt: entry.completedAt } : {}),
      ...(entry.completedVersion !== undefined ? { completedVersion: entry.completedVersion } : {}),
      ...(entry.draft !== undefined ? { draft: entry.draft } : {}),
      ...(entry.draftFiles !== undefined ? { draftFiles: { ...entry.draftFiles } } : {}),
      ...(entry.solutions !== undefined
        ? {
            solutions: entry.solutions.map((solution) => ({
              savedAt: solution.savedAt,
              contentVersion: solution.contentVersion,
              code: solution.code,
              ...(solution.files !== undefined ? { files: { ...solution.files } } : {})
            }))
          }
        : {}),
      ...(entry.rank !== undefined ? { rank: entry.rank } : {}),
      ...(entry.slips !== undefined ? { slips: entry.slips } : {})
    }
  }

  const exams: Record<string, ExamState> = {}
  for (const [id, entry] of Object.entries(body.exams)) {
    if (UNSAFE_KEYS.has(id) || !isRecord(entry)) {
      throw new Error(`Invalid exam state entry for ${id}.`)
    }
    if (typeof entry.submitted !== 'boolean' || typeof entry.passed !== 'boolean') {
      throw new Error(`Malformed exam state fields for ${id}.`)
    }
    exams[id] = {
      submitted: entry.submitted,
      passed: entry.passed
    }
  }

  const activeArea =
    body.activeArea === undefined
      ? 'python'
      : typeof body.activeArea === 'string' && body.activeArea.length > 0
        ? body.activeArea
        : (() => {
            throw new Error('Invalid activeArea in progress file.')
          })()

  const cardDefaultMode: EditorMode =
    body.cardDefaultMode === undefined
      ? 'exam'
      : body.cardDefaultMode === 'learn' || body.cardDefaultMode === 'exam'
        ? body.cardDefaultMode
        : (() => {
            throw new Error('Invalid cardDefaultMode in progress file.')
          })()

  const understoodTopics: Record<string, string> = {}
  if (body.understoodTopics !== undefined) {
    if (!isRecord(body.understoodTopics)) {
      throw new Error('Invalid understoodTopics entry in progress file.')
    }
    for (const [id, timestamp] of Object.entries(body.understoodTopics)) {
      if (UNSAFE_KEYS.has(id) || typeof timestamp !== 'string') {
        throw new Error(`Malformed understoodTopics entry for ${id}.`)
      }
      understoodTopics[id] = timestamp
    }
  }

  const reviews: Record<string, ReviewState> = {}
  if (body.reviews !== undefined) {
    if (!isRecord(body.reviews)) {
      throw new Error('Invalid reviews entry in progress file.')
    }
    for (const [id, entry] of Object.entries(body.reviews)) {
      if (UNSAFE_KEYS.has(id) || !isRecord(entry)) {
        throw new Error(`Invalid review entry for ${id}.`)
      }
      if (
        (entry.rating !== 'solid' && entry.rating !== 'works-but' && entry.rating !== 'again') ||
        typeof entry.repetitions !== 'number' ||
        !Number.isInteger(entry.repetitions) ||
        entry.repetitions < 0 ||
        typeof entry.intervalDays !== 'number' ||
        !Number.isFinite(entry.intervalDays) ||
        entry.intervalDays < 0 ||
        typeof entry.ease !== 'number' ||
        !Number.isFinite(entry.ease) ||
        entry.ease <= 0 ||
        typeof entry.nextReviewAt !== 'string' ||
        typeof entry.lastReviewedAt !== 'string' ||
        (entry.mode !== 'learn' && entry.mode !== 'exam') ||
        (entry.lastExerciseId !== undefined && typeof entry.lastExerciseId !== 'string')
      ) {
        throw new Error(`Malformed review fields for ${id}.`)
      }
      reviews[id] = {
        rating: entry.rating,
        repetitions: entry.repetitions,
        intervalDays: entry.intervalDays,
        ease: entry.ease,
        nextReviewAt: entry.nextReviewAt,
        lastReviewedAt: entry.lastReviewedAt,
        mode: entry.mode,
        ...(entry.lastExerciseId !== undefined ? { lastExerciseId: entry.lastExerciseId } : {})
      }
    }
  }

  const seenVersions: Record<string, number> = {}
  if (body.seenVersions !== undefined) {
    if (!isRecord(body.seenVersions)) {
      throw new Error('Invalid seenVersions entry in progress file.')
    }
    for (const [id, version] of Object.entries(body.seenVersions)) {
      if (UNSAFE_KEYS.has(id) || typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
        throw new Error(`Malformed seenVersions entry for ${id}.`)
      }
      seenVersions[id] = version
    }
  }

  let placement: PlacementResult | undefined
  if (body.placement !== undefined) {
    const rawPlacement = body.placement
    if (
      !isRecord(rawPlacement) ||
      typeof rawPlacement.areaId !== 'string' ||
      rawPlacement.areaId.length === 0 ||
      typeof rawPlacement.pathId !== 'string' ||
      rawPlacement.pathId.length === 0 ||
      typeof rawPlacement.topicFolder !== 'string' ||
      rawPlacement.topicFolder.length === 0 ||
      typeof rawPlacement.score !== 'number' ||
      !Number.isInteger(rawPlacement.score) ||
      rawPlacement.score < 0 ||
      typeof rawPlacement.answered !== 'number' ||
      !Number.isInteger(rawPlacement.answered) ||
      rawPlacement.answered < 0 ||
      typeof rawPlacement.total !== 'number' ||
      !Number.isInteger(rawPlacement.total) ||
      rawPlacement.total < 0 ||
      typeof rawPlacement.skipped !== 'boolean' ||
      typeof rawPlacement.stoppedEarly !== 'boolean' ||
      typeof rawPlacement.completedAt !== 'string'
    ) {
      throw new Error('Malformed placement entry in progress file.')
    }
    placement = {
      areaId: rawPlacement.areaId,
      pathId: rawPlacement.pathId,
      topicFolder: rawPlacement.topicFolder,
      score: rawPlacement.score,
      answered: rawPlacement.answered,
      total: rawPlacement.total,
      skipped: rawPlacement.skipped,
      stoppedEarly: rawPlacement.stoppedEarly,
      completedAt: rawPlacement.completedAt
    }
  }

  return {
    version: PROGRESS_SCHEMA_VERSION,
    activeArea,
    activePath: body.activePath,
    cardDefaultMode,
    ...(body.lastItemId !== undefined ? { lastItemId: body.lastItemId } : {}),
    items,
    exams,
    understoodTopics,
    reviews,
    seenVersions,
    ...(placement !== undefined ? { placement } : {}),
    ...(sanitizeStudySeconds(body.studySeconds) ? { studySeconds: sanitizeStudySeconds(body.studySeconds) } : {}),
    ...(body.profile !== undefined ? { profile: parseProfile(body.profile) } : {}),
    ...sanitizeMockExams(body.examXp, body.mockExams)
  }
}
