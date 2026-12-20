import { useCallback, useEffect, useRef, useState } from 'react'
import type { EditorMode } from '../../shared/exercise'
import type { PlacementResult } from '../../shared/placement'
import {
  acknowledgeItemUpdate,
  addStudyTime,
  clearExamSubmission,
  countSlip,
  createEmptyProgress,
  type CodeState,
  type LearningProgress,
  markItemCompleted,
  markTopicUnderstood,
  type Profile,
  rateAttempt,
  recordCardReview,
  recordExamSubmission,
  recordTopicReview,
  saveItemDraft,
  savePlacementResult,
  setActivePath,
  setCardDefaultMode,
  startOver,
  unmarkTopicUnderstood
} from '../../shared/progress'
import { type MockExamResult, recordMockExam } from '../../shared/mockExam'
import { type Rank, totalXp } from '../../shared/ranks'
import type { CardRating } from '../../shared/srs'
import { loadProgress, saveProgress } from './progressStore'

const DRAFT_SAVE_DELAY_MS = 350

export function useProgress() {
  const [progress, setProgress] = useState<LearningProgress>(() => createEmptyProgress())
  const [loaded, setLoaded] = useState(false)

  const progressRef = useRef(progress)
  const mutatedBeforeLoad = useRef(false)
  const draftTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const writeQueue = useRef<Promise<void>>(Promise.resolve())

  const enqueueWrite = useCallback((snapshot: LearningProgress) => {
    writeQueue.current = writeQueue.current
      .then(() => saveProgress(snapshot))
      .catch((error) => {
        console.error('Failed to persist learning progress', error)
      })
  }, [])

  useEffect(() => {
    let active = true
    void loadProgress().then((stored) => {
      if (!active) return
      if (!mutatedBeforeLoad.current) {
        progressRef.current = stored
        setProgress(stored)
      }
      setLoaded(true)
    })
    return () => {
      active = false
      if (draftTimer.current !== undefined) {
        clearTimeout(draftTimer.current)
        draftTimer.current = undefined
        enqueueWrite(progressRef.current)
      }
    }
  }, [enqueueWrite])

  const commit = useCallback(
    (updater: (prev: LearningProgress) => LearningProgress, immediate: boolean) => {
      mutatedBeforeLoad.current = true
      const next = updater(progressRef.current)
      if (next === progressRef.current) return
      progressRef.current = next
      setProgress(next)
      if (draftTimer.current !== undefined) {
        clearTimeout(draftTimer.current)
        draftTimer.current = undefined
      }
      if (immediate) {
        enqueueWrite(next)
      } else {
        draftTimer.current = setTimeout(() => {
          draftTimer.current = undefined
          enqueueWrite(progressRef.current)
        }, DRAFT_SAVE_DELAY_MS)
      }
    },
    [enqueueWrite]
  )

  async function flushBeforeRestart() {
    clearTimeout(draftTimer.current)
    await writeQueue.current
    await saveProgress(progressRef.current)
  }

  const completeItem = useCallback(
    (itemId: string, contentVersion?: number, solution?: CodeState) =>
      commit((prev) => markItemCompleted(prev, itemId, undefined, contentVersion, solution), true),
    [commit]
  )

  const updateDraft = useCallback(
    (itemId: string, draft: string, draftFiles?: Record<string, string>) =>
      commit((prev) => saveItemDraft(prev, itemId, draft, draftFiles), false),
    [commit]
  )

  const setLastItem = useCallback(
    (itemId: string) =>
      commit((prev) => (prev.lastItemId === itemId ? prev : { ...prev, lastItemId: itemId }), false),
    [commit]
  )

  const submitExam = useCallback(
    (exerciseId: string, passed: boolean, draft: string, contentVersion?: number, draftFiles?: Record<string, string>) =>
      commit((prev) => recordExamSubmission(prev, exerciseId, passed, draft, undefined, contentVersion, draftFiles), true),
    [commit]
  )

  const resetExam = useCallback(
    (exerciseId: string) => commit((prev) => clearExamSubmission(prev, exerciseId), true),
    [commit]
  )

  const replaceProgress = useCallback(
    (next: LearningProgress) => commit(() => next, true),
    [commit]
  )

  const setTopicUnderstood = useCallback(
    (topicId: string, understood: boolean, itemVersions?: Record<string, number>) =>
      commit(
        (prev) => (understood ? markTopicUnderstood(prev, topicId, undefined, itemVersions) : unmarkTopicUnderstood(prev, topicId)),
        true
      ),
    [commit]
  )

  const selectActivePath = useCallback(
    (areaId: string, pathId: string) => commit((prev) => setActivePath(prev, areaId, pathId), true),
    [commit]
  )

  const setCardMode = useCallback(
    (mode: EditorMode) => commit((prev) => setCardDefaultMode(prev, mode), true),
    [commit]
  )

  const saveCardReview = useCallback(
    (cardId: string, rating: CardRating, mode: EditorMode, draft: string, nowMs?: number, contentVersion?: number) =>
      commit((prev) => recordCardReview(prev, cardId, rating, mode, draft, nowMs, contentVersion), true),
    [commit]
  )

  const saveTopicReview = useCallback(
    (topicId: string, exerciseId: string, rating: CardRating, nowMs?: number) =>
      commit((prev) => recordTopicReview(prev, topicId, exerciseId, rating, nowMs), true),
    [commit]
  )

  const savePlacement = useCallback(
    (placement: PlacementResult) => commit((prev) => savePlacementResult(prev, placement), true),
    [commit]
  )

  const acknowledgeUpdate = useCallback(
    (itemId: string, contentVersion: number) =>
      commit((prev) => acknowledgeItemUpdate(prev, itemId, contentVersion), true),
    [commit]
  )

  const addSlip = useCallback((itemId: string) => commit((prev) => countSlip(prev, itemId), true), [commit])

  const beginAgain = useCallback((itemId: string) => commit((prev) => startOver(prev, itemId), true), [commit])

  /** Returns the rank of this attempt, the XP it added and the XP now, or undefined when it earns none. */
  const rateItem = useCallback(
    (itemId: string, mode: EditorMode, hasRemark: boolean, retrying = false): { rank: Rank; gained: number; xp: number } | undefined => {
      const before = totalXp(progressRef.current)
      const rated = rateAttempt(progressRef.current, itemId, mode, hasRemark, retrying)
      commit(() => rated.progress, true)
      const xp = totalXp(rated.progress)
      return rated.rank && { rank: rated.rank, gained: xp - before, xp }
    },
    [commit]
  )

  const addStudySeconds = useCallback(
    (seconds: number) => commit((prev) => addStudyTime(prev, seconds), false),
    [commit]
  )

  /** Returns the XP now. */
  const saveMockExam = useCallback(
    (result: MockExamResult): number => {
      const next = recordMockExam(progressRef.current, result)
      commit(() => next, true)
      return totalXp(next)
    },
    [commit]
  )

  const saveProfile = useCallback(
    (profile: Profile) => commit((prev) => ({ ...prev, profile: { ...prev.profile, ...profile } }), true),
    [commit]
  )

  return {
    progress,
    loaded,
    flushBeforeRestart,
    addSlip,
    beginAgain,
    rateItem,
    saveMockExam,
    saveProfile,
    addStudySeconds,
    completeItem,
    updateDraft,
    setLastItem,
    submitExam,
    resetExam,
    replaceProgress,
    setTopicUnderstood,
    selectActivePath,
    setCardMode,
    saveCardReview,
    saveTopicReview,
    savePlacement,
    acknowledgeUpdate
  }
}
