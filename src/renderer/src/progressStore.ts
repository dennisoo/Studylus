import {
  createEmptyProgress,
  type LearningProgress,
  PROGRESS_SCHEMA_VERSION,
  sanitizeStudySeconds,
  upgradeProgress
} from '../../shared/progress'
import { sanitizeMockExams } from '../../shared/mockExam'

const DB_NAME = 'studylus'
const DB_VERSION = 1
const STORE_NAME = 'state'
const PROGRESS_KEY = 'learning-progress'

let memoryFallback = createEmptyProgress()

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'))
  })
}

function normalizeStoredProgress(stored: unknown): LearningProgress {
  const value = upgradeProgress(stored)
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return createEmptyProgress()
  }
  const record = value as Partial<LearningProgress>
  if (
    record.version !== PROGRESS_SCHEMA_VERSION ||
    typeof record.activePath !== 'string' ||
    record.items === null ||
    typeof record.items !== 'object' ||
    record.exams === null ||
    typeof record.exams !== 'object'
  ) {
    return createEmptyProgress()
  }
  const rawUnderstood = record.understoodTopics
  const understoodTopics =
    rawUnderstood !== null && typeof rawUnderstood === 'object' && !Array.isArray(rawUnderstood)
      ? (rawUnderstood as Record<string, string>)
      : {}
  const rawReviews = record.reviews
  const reviews =
    rawReviews !== null && typeof rawReviews === 'object' && !Array.isArray(rawReviews)
      ? (rawReviews as LearningProgress['reviews'])
      : {}
  const activeArea = typeof record.activeArea === 'string' && record.activeArea ? record.activeArea : 'python'
  const cardDefaultMode = record.cardDefaultMode === 'learn' ? 'learn' : 'exam'
  const seenVersions: Record<string, number> = {}
  const rawSeen = record.seenVersions
  if (rawSeen !== null && typeof rawSeen === 'object' && !Array.isArray(rawSeen)) {
    for (const [id, version] of Object.entries(rawSeen)) {
      if (
        id !== '__proto__' &&
        id !== 'constructor' &&
        id !== 'prototype' &&
        typeof version === 'number' &&
        Number.isInteger(version) &&
        version >= 1
      ) {
        seenVersions[id] = version
      }
    }
  }
  const { studySeconds: _raw, examXp, mockExams, ...rest } = record as LearningProgress
  const studySeconds = sanitizeStudySeconds(_raw)
  return {
    ...rest,
    ...(studySeconds ? { studySeconds } : {}),
    ...sanitizeMockExams(examXp, mockExams),
    activeArea,
    cardDefaultMode,
    understoodTopics,
    reviews,
    seenVersions
  }
}

export async function loadProgress(): Promise<LearningProgress> {
  if (typeof indexedDB === 'undefined') {
    return memoryFallback
  }
  try {
    const db = await openDatabase()
    return await new Promise<LearningProgress>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const request = tx.objectStore(STORE_NAME).get(PROGRESS_KEY)
      let stored: unknown
      request.onsuccess = () => {
        stored = request.result
      }
      tx.oncomplete = () => {
        db.close()
        resolve(normalizeStoredProgress(stored))
      }
      tx.onerror = () => {
        db.close()
        resolve(createEmptyProgress())
      }
      tx.onabort = () => {
        db.close()
        resolve(createEmptyProgress())
      }
    })
  } catch {
    return createEmptyProgress()
  }
}

export async function saveProgress(progress: LearningProgress): Promise<void> {
  if (typeof indexedDB === 'undefined') {
    memoryFallback = progress
    return
  }
  const db = await openDatabase()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(progress, PROGRESS_KEY)
    tx.oncomplete = () => {
      db.close()
      resolve()
    }
    tx.onerror = () => {
      db.close()
      reject(tx.error ?? new Error('Failed to write progress to IndexedDB'))
    }
    tx.onabort = () => {
      db.close()
      reject(tx.error ?? new Error('IndexedDB progress transaction aborted'))
    }
  })
}
