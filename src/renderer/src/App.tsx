import { Fragment, type ReactNode, useEffect, useRef, useState } from 'react'
import { CARDS, EXERCISES, getArea, getAreaCards, getAreaPuzzles, resolveAreaName } from '../../content/exercises'
import {
  findLessonById,
  findTopicByItemId,
  getAreaTopics,
  getNextItemInPath,
  getPathLanguage,
  getPathTopics,
  intermediatePathFrom,
  TOPICS
} from '../../content/topics'
import { type EditorMode, type Exercise, type PuzzleFilter, resolveExerciseText } from '../../shared/exercise'
import { getLanguage, type LanguageSetup } from '../../languages/runtime'
import { DEFAULT_LOCALE, getMessages, type Locale } from '../../shared/i18n'
import {
  getDueTopics,
  getTopicItemVersions,
  hasLearningActivity,
  isItemUpdated,
  markItemCompleted,
  nextRecommendedItem,
  nextStartItem,
  parseProgressImport,
  pickReviewExercise,
  serializeProgress
} from '../../shared/progress'
import { learningWeek, totalXp, weeklyGoal } from '../../shared/ranks'
import { getNextSuggestion, type NextSuggestion } from '../../shared/recommendations'
import { buildDueQueue } from '../../shared/srs'
import {
  getContentVersion,
  type HelpLinkRef,
  resolveLessonText,
  resolvePredictText,
  resolveTopicText,
  TOPIC_PHASES,
  type Topic,
  type TopicItemRef,
  type TopicPhase
} from '../../shared/topic'
import { AreaView } from './AreaView'
import { rememberCardArea } from './cardArea'
import { CardsView } from './CardsView'
import { CardWorkspace } from './CardWorkspace'
import { Icon, Logo } from './art'
import { StudyPreferences } from './StudyPreferences'
import { BackButton } from './Course'
import { CompleteView } from './CompleteView'
import { ExerciseWorkspace } from './ExerciseWorkspace'
import { type ContinueInfo, HomeView } from './HomeView'
import { LessonView } from './LessonView'
import { LevelButton, LevelsDialog } from './Level'
import { LibraryView } from './LibraryView'
import { MockExamView } from './MockExamView'
import { useStudyTimer } from './useStudyTimer'
import { OnboardingView } from './OnboardingView'
import { PathView } from './PathView'
import { PlacementView } from './PlacementView'
import { PredictView } from './PredictView'
import { pickAny, PuzzlesView, unsolved } from './PuzzlesView'
import { ProfileBox } from './HomeView'
import { useUpdates } from './useUpdates'
import { SettingsDialog } from './SettingsDialog'
import { SetupDialog } from './SetupDialog'
import { playCue } from './sounds'
import { resolveSuggestionDetails } from './topicParts'
import { TopicView } from './TopicView'
import { useProgress } from './useProgress'
import { useTheme } from './useTheme'

type ViewState =
  | { kind: 'home' }
  | { kind: 'library' }
  | { kind: 'area'; areaId: string }
  | { kind: 'path'; areaId: string; pathId: string }
  | { kind: 'topic'; areaId: string; pathId: string; topicId: string }
  | { kind: 'complete'; areaId: string; pathId: string; topicId: string; suggestion: NextSuggestion | null }
  | { kind: 'cards'; areaId: string }
  | { kind: 'card'; areaId: string; cardId: string; queue: string[]; deckId?: string }
  | { kind: 'puzzles'; areaId: string; filter: PuzzleFilter }
  | { kind: 'puzzle'; areaId: string; puzzleId: string; filter: PuzzleFilter; retry?: number }
  | { kind: 'placement'; areaId: string }
  | { kind: 'mockExam'; areaId: string }
  | {
      kind: 'item'
      retry?: number
      areaId: string
      pathId: string
      ref: TopicItemRef
      returnTo?: { view: ViewState; label: string }
      isTopicReview?: boolean
      reviewSessionId?: number
    }

/** The workspace belongs to a topic. A puzzle has none, so it gets one with nothing but itself. */
const puzzleTopic = (puzzle: Exercise): Topic => ({
  id: puzzle.id,
  folder: '',
  area: puzzle.area,
  language: puzzle.language,
  paths: [],
  i18n: {},
  understand: [],
  predict: [],
  write: [puzzle],
  prove: []
})

const firstItem = (topic: Topic): TopicItemRef => {
  const phase = TOPIC_PHASES.find((candidate) => topic[candidate].length > 0)!
  return { topicId: topic.id, phase, itemId: topic[phase][0]!.id }
}

/** Saved progress can name a path that no longer exists, such as the former single Advanced path. */
function pathViewState(areaId: string, pathId: string): ViewState {
  if (getPathTopics(areaId, pathId).length === 0) return { kind: 'area', areaId: 'advanced' }
  return { kind: 'path', areaId, pathId }
}

export function App() {
  const locale: Locale = DEFAULT_LOCALE
  const t = getMessages(locale)
  const { preference, resolved, setPreference } = useTheme()
  const {
    progress,
    loaded,
    flushBeforeRestart,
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
    acknowledgeUpdate,
    addSlip,
    beginAgain,
    rateItem,
    saveMockExam,
    saveProfile,
    addStudySeconds
  } = useProgress()
  // Not before the stored progress is in: the first change would replace it.
  useStudyTimer((seconds) => loaded && addStudySeconds(seconds))

  const [view, setView] = useState<ViewState>({ kind: 'home' })
  const [activeLearnByTopic, setActiveLearnByTopic] = useState<Record<string, string>>({})
  const [activeExamByTopic, setActiveExamByTopic] = useState<Record<string, string>>({})
  const [transferNotice, setTransferNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const reviewSessionCounter = useRef(0)

  const [dialog, setDialog] = useState<'levels' | 'settings' | null>(null)
  const [introRequested, setIntroRequested] = useState(false)

  const goal = weeklyGoal(progress)
  const preferences = (
    <StudyPreferences
      t={t}
      theme={preference}
      goal={goal}
      onThemeChange={setPreference}
      onGoalChange={(weeklyGoal) => saveProfile({ weeklyGoal })}
    />
  )

  // Sounds once when this week's learning days first reach the goal (not when the app loads already past it).
  const weekDays = learningWeek(progress).filter(Boolean).length
  const lastWeekDays = useRef<number | null>(null)
  useEffect(() => {
    if (!loaded) return
    if (lastWeekDays.current !== null && lastWeekDays.current < goal && weekDays >= goal) playCue('goal')
    lastWeekDays.current = weekDays
  }, [loaded, weekDays, goal])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = t.appTitle
  }, [locale, t.appTitle])

  function openHome() {
    setView({ kind: 'home' })
  }

  function openLibrary() {
    setView({ kind: 'library' })
  }

  function openArea(areaId: string) {
    if (areaId === 'intermediate') {
      openIntermediate()
      return
    }
    setView({ kind: 'area', areaId })
  }

  function openPath(areaId: string, pathId: string) {
    selectActivePath(areaId, pathId)
    setView(pathViewState(areaId, pathId))
  }

  function openTopic(areaId: string, pathId: string, topicId: string) {
    selectActivePath(areaId, pathId)
    setView({ kind: 'topic', areaId, pathId, topicId })
  }

  function openIntermediate() {
    openPath('intermediate', intermediatePathFrom(currentAreaId, currentPathId))
  }

  function openCards(areaId: string) {
    rememberCardArea(areaId)
    setView({ kind: 'cards', areaId })
  }

  function openPuzzles(areaId: string, filter: PuzzleFilter = {}) {
    setView({ kind: 'puzzles', areaId, filter })
  }

  function openPuzzle(areaId: string, puzzleId: string, filter: PuzzleFilter = {}) {
    setView({ kind: 'puzzle', areaId, puzzleId, filter })
  }

  function openMockExam(areaId: string) {
    setView({ kind: 'mockExam', areaId })
  }

  function openPlacement(areaId: string) {
    setView({ kind: 'placement', areaId })
  }

  function openCardSession(areaId: string, queue: string[], deckId?: string) {
    const firstId = queue[0]
    if (!firstId) return
    setLastItem(firstId)
    setView({ kind: 'card', areaId, cardId: firstId, queue, ...(deckId ? { deckId } : {}) })
  }

  function openItem(
    ref: TopicItemRef,
    areaId: string,
    pathId: string,
    returnTo?: { view: ViewState; label: string }
  ) {
    setTransferNotice(null)
    if (ref.phase === 'write') {
      setActiveLearnByTopic((prev) => ({ ...prev, [ref.topicId]: ref.itemId }))
    } else if (ref.phase === 'prove') {
      setActiveExamByTopic((prev) => ({ ...prev, [ref.topicId]: ref.itemId }))
    }
    selectActivePath(areaId, pathId)
    setLastItem(ref.itemId)
    setView({ kind: 'item', areaId, pathId, ref, ...(returnTo ? { returnTo } : {}) })
  }

  /** A solved exercise or puzzle by id, from the profile. */
  function openExercise(id: string) {
    const puzzle = EXERCISES.find((exercise) => exercise.id === id && exercise.kind === 'puzzle')
    if (puzzle) return openPuzzle(puzzle.area, id)
    const found = findTopicByItemId(id)
    if (found) openItem({ topicId: found.topic.id, phase: found.phase, itemId: id }, found.topic.area, found.topic.paths[0]!)
  }

  function openTopicReview(topic: Topic, areaId: string, pathId: string) {
    const exam = pickReviewExercise(topic, progress)
    resetExam(exam.id)
    reviewSessionCounter.current += 1
    setActiveExamByTopic((prev) => ({ ...prev, [topic.id]: exam.id }))
    selectActivePath(areaId, pathId)
    setLastItem(exam.id)
    setView({
      kind: 'item',
      areaId,
      pathId,
      ref: { topicId: topic.id, phase: 'prove', itemId: exam.id },
      isTopicReview: true,
      reviewSessionId: reviewSessionCounter.current
    })
  }

  function followSuggestion(suggestion: NextSuggestion) {
    if (suggestion.kind === 'due-cards') {
      openCards(suggestion.areaId)
      return
    }
    if (suggestion.isTopicReview && suggestion.topicId) {
      const targetTopic = getAreaTopics(suggestion.areaId).find((candidate) => candidate.id === suggestion.topicId)
      if (targetTopic) {
        openTopicReview(targetTopic, suggestion.areaId, suggestion.pathId)
        return
      }
    }
    if (suggestion.itemRef) {
      openItem(suggestion.itemRef, suggestion.areaId, suggestion.pathId)
    }
  }

  function selectPhase(topic: Topic, phase: TopicPhase, areaId: string, pathId: string) {
    if (phase === 'understand') {
      const lesson = topic.understand.find((entry) => !progress.items[entry.id]?.completed) ?? topic.understand[0]
      if (lesson) openItem({ topicId: topic.id, phase, itemId: lesson.id }, areaId, pathId)
      return
    }
    if (phase === 'predict') {
      const item = topic.predict.find((entry) => !progress.items[entry.id]?.completed) ?? topic.predict[0]
      if (item) openItem({ topicId: topic.id, phase, itemId: item.id }, areaId, pathId)
      return
    }
    if (phase === 'write') {
      const remembered = activeLearnByTopic[topic.id]
      const item =
        topic.write.find((entry) => entry.id === remembered) ??
        topic.write.find((entry) => !progress.items[entry.id]?.completed) ??
        topic.write[0]
      if (item) openItem({ topicId: topic.id, phase, itemId: item.id }, areaId, pathId)
      return
    }
    const remembered = activeExamByTopic[topic.id]
    const item =
      topic.prove.find((entry) => entry.id === remembered) ??
      topic.prove.find((entry) => !progress.exams[entry.id]?.submitted) ??
      topic.prove[0]
    if (item) openItem({ topicId: topic.id, phase: 'prove', itemId: item.id }, areaId, pathId)
  }

  function advanceAfter(itemId: string, areaId: string, pathId: string, contentVersion?: number) {
    const pathTopics = getPathTopics(areaId, pathId)
    const nextProgress = markItemCompleted(progress, itemId, undefined, contentVersion)
    const next = getNextItemInPath(pathTopics, itemId, nextProgress)
    if (next) {
      openItem(next, areaId, pathId)
    } else {
      setView({ kind: 'path', areaId, pathId })
    }
  }

  /** The step to go on with: the last one, or the first open one after it once that is done. */
  function continueTarget(): { areaId: string; pathId: string; topic: Topic; ref: TopicItemRef; done: boolean } {
    let areaId = getArea(progress.activeArea) ? progress.activeArea : 'python'
    let pathId = progress.activePath
    let topics = getPathTopics(areaId, pathId)
    if (topics.length === 0) {
      // Saved progress can name the former Puzzles path. Stay in that language.
      pathId = Object.keys(getArea(areaId)?.paths ?? {})[0] ?? pathId
      topics = getPathTopics(areaId, pathId)
    }
    if (topics.length === 0) {
      areaId = 'python'
      pathId = 'complete-beginner'
      topics = getPathTopics(areaId, pathId)
    }
    const last = progress.lastItemId ? findTopicByItemId(progress.lastItemId, topics) : undefined
    if (last && !topics.includes(last.topic)) {
      areaId = last.topic.area
      pathId = last.topic.paths[0] ?? pathId
      topics = getPathTopics(areaId, pathId)
    }
    let ref: TopicItemRef | null = last
      ? { topicId: last.topic.id, phase: last.phase, itemId: progress.lastItemId! }
      : nextStartItem(topics, progress, areaId, pathId)
    if (last && ref && progress.items[ref.itemId]?.completed) {
      // The same step the button after that exercise offers, but never a review: those have their own place.
      const suggestion = getNextSuggestion({
        areaId,
        pathId,
        pathTopics: topics,
        allAreaTopics: getAreaTopics(areaId),
        // Home never offers a review, so a due one must not hide the next step.
        progress: { ...progress, reviews: {} },
        currentItemId: ref.itemId,
        currentTopicId: last.topic.id
      })
      ref =
        suggestion?.kind === 'continue-topic' || suggestion?.kind === 'next-topic'
          ? (suggestion.itemRef ?? null)
          : nextRecommendedItem(topics, progress)
    }
    const topic: Topic = topics.find((candidate) => candidate.id === ref?.topicId) ?? last?.topic ?? topics[0]!
    // Nothing is open any more: Home leads to the path, as the completion page does.
    return { areaId, pathId, topic, ref: ref ?? firstItem(topic), done: !ref }
  }

  function continueInfo({ areaId, pathId, topic, ref, done }: ReturnType<typeof continueTarget>): ContinueInfo {
    const steps = [...topic.understand, ...topic.predict, ...topic.write]
    const index = steps.findIndex((item) => item.id === ref.itemId)
    const item = [...steps, ...topic.prove].find((candidate) => candidate.id === ref.itemId)!
    const starter = 'demoCode' in item ? item.demoCode : 'code' in item ? item.code : item.starterCode
    const { title } =
      'demoCode' in item
        ? resolveLessonText(item, locale)
        : 'code' in item
          ? resolvePredictText(item, locale)
          : resolveExerciseText(item, locale)
    return {
      areaId,
      pathId,
      topicId: topic.id,
      title,
      topicTitle: resolveTopicText(topic, locale).title,
      // One of the Prove exercises is enough, so together they are the last step.
      step: index === -1 ? steps.length + 1 : index + 1,
      steps: steps.length + 1,
      code: progress.items[item.id]?.draft ?? starter,
      language: item.language,
      done
    }
  }

  function handleContinue() {
    const { areaId, pathId, ref, done } = continueTarget()
    if (done) openPath(areaId, pathId)
    else openItem(ref, areaId, pathId)
  }

  function closeIntro() {
    setIntroRequested(false)
    saveProfile({ introSeen: true })
  }

  async function handleExport() {
    setTransferNotice(null)
    if (!window.studylusProgress) return
    try {
      const result = await window.studylusProgress.exportFile(serializeProgress(progress))
      if (result.status === 'saved') {
        setTransferNotice({ kind: 'ok', text: t.path.exportedNotice })
      }
    } catch {
      setTransferNotice({ kind: 'error', text: t.path.importInvalidNotice })
    }
  }

  async function handleImport() {
    setTransferNotice(null)
    if (!window.studylusProgress) return
    try {
      const result = await window.studylusProgress.importFile()
      if (result.status === 'canceled') return
      if (result.status === 'too-large') {
        setTransferNotice({ kind: 'error', text: t.path.importTooLargeNotice })
        return
      }
      const imported = parseProgressImport(result.content)
      replaceProgress(imported)
      setTransferNotice({ kind: 'ok', text: t.path.importedNotice })
    } catch {
      setTransferNotice({ kind: 'error', text: t.path.importInvalidNotice })
    }
  }

  const currentAreaId = view.kind === 'home' || view.kind === 'library' ? progress.activeArea : view.areaId
  const currentAreaName = resolveAreaName(currentAreaId, locale)
  const isInPath = view.kind === 'path' || view.kind === 'topic' || view.kind === 'item' || view.kind === 'complete'
  const currentPathId = isInPath ? view.pathId : progress.activePath
  const pathTopics = isInPath ? getPathTopics(currentAreaId, currentPathId) : []

  const activeTopic =
    view.kind === 'item'
      ? pathTopics.find((topic) => topic.id === view.ref.topicId) ?? findTopicByItemId(view.ref.itemId)?.topic
      : view.kind === 'topic' || view.kind === 'complete'
        ? pathTopics.find((topic) => topic.id === view.topicId)
        : undefined
  const activeLesson =
    view.kind === 'item' && view.ref.phase === 'understand'
      ? activeTopic?.understand.find((item) => item.id === view.ref.itemId)
      : undefined
  const activePredict =
    view.kind === 'item' && view.ref.phase === 'predict'
      ? activeTopic?.predict.find((item) => item.id === view.ref.itemId)
      : undefined
  const activeExercise =
    view.kind === 'item' && (view.ref.phase === 'write' || view.ref.phase === 'prove')
      ? (view.ref.phase === 'write' ? activeTopic?.write : activeTopic?.prove)?.find(
          (item) => item.id === view.ref.itemId
        )
      : undefined
  const activePuzzle =
    view.kind === 'puzzle' ? EXERCISES.find((exercise) => exercise.id === view.puzzleId) : undefined
  const otherOpenPuzzles =
    view.kind === 'puzzle'
      ? unsolved(getAreaPuzzles(view.areaId, view.filter), progress).filter((puzzle) => puzzle.id !== view.puzzleId)
      : []
  const activeCard =
    view.kind === 'card' ? CARDS.find((card) => card.id === view.cardId) : undefined

  const itemTitle = activeLesson
    ? resolveLessonText(activeLesson, locale).title
    : activePredict
      ? resolvePredictText(activePredict, locale).title
      : activeExercise
        ? resolveExerciseText(activeExercise, locale).title
        : undefined
  const topicTitle = activeTopic ? resolveTopicText(activeTopic, locale).title : undefined
  const activeTopicIndex = activeTopic ? pathTopics.findIndex((topic) => topic.id === activeTopic.id) : -1
  const hasNextTopic = activeTopicIndex !== -1 && activeTopicIndex < pathTopics.length - 1
  const currentAreaMeta = getArea(currentAreaId)
  const currentLanguage = view.kind === 'home' || view.kind === 'library' ? undefined : currentAreaMeta?.language
  const pathLanguage =
    view.kind === 'path' && currentAreaMeta?.kind === 'concepts'
      ? getPathLanguage(view.areaId, view.pathId)
      : undefined
  const languageOptions = pathLanguage
    ? Object.keys(currentAreaMeta?.paths ?? {}).map((pathId) => ({
        pathId,
        label: resolveAreaName(getPathLanguage(currentAreaId, pathId) ?? pathId, locale)
      }))
    : []
  const allCurrentAreaTopics =
    isInPath ? getAreaTopics(currentAreaId) : []
  const areaDueCardCount =
    isInPath
      ? buildDueQueue(
          getAreaCards(currentAreaId).map((card) => card.id),
          progress.reviews
        ).length
      : 0
  const allKnownTopics = allCurrentAreaTopics.length > 0 ? allCurrentAreaTopics : pathTopics
  const activeSuggestion =
    view.kind === 'item' && activeTopic && !view.returnTo
      ? getNextSuggestion({
          areaId: view.areaId,
          pathId: view.pathId,
          pathTopics,
          allAreaTopics: allKnownTopics,
          progress,
          currentItemId: view.ref.itemId,
          currentTopicId: activeTopic.id,
          dueCardCount: areaDueCardCount
        })
      : null
  const activeSuggestionDetails = activeSuggestion
    ? resolveSuggestionDetails(activeSuggestion, allKnownTopics, locale, t)
    : null

  const retrying = (view.kind === 'item' || view.kind === 'puzzle') && Boolean(view.retry)
  function retryInExam() {
    if (view.kind === 'item' || view.kind === 'puzzle') setView({ ...view, retry: (view.retry ?? 0) + 1 })
  }
  function exitRetry() {
    if (view.kind === 'item' || view.kind === 'puzzle') setView({ ...view, retry: undefined })
  }

  function switchWorkspaceMode(nextMode: EditorMode) {
    if (retrying && activeExercise?.mode === 'learn') {
      if (nextMode === 'learn') exitRetry()
      return
    }
    if (view.kind !== 'item' || !activeTopic || !activeExercise || activeExercise.mode === nextMode) return
    selectPhase(activeTopic, nextMode === 'learn' ? 'write' : 'prove', view.areaId, view.pathId)
  }

  function handleToggleTopicUnderstood(topicId: string, understood: boolean) {
    const topic =
      pathTopics.find((candidate) => candidate.id === topicId) ??
      allKnownTopics.find((candidate) => candidate.id === topicId)
    setTopicUnderstood(topicId, understood, understood && topic ? getTopicItemVersions(topic) : undefined)
  }

  function openHelpLink(link: HelpLinkRef) {
    if (view.kind !== 'item') return
    const target = findLessonById(link.itemId)
    if (!target) return
    // A concept lesson shared by several languages opens within the current topic.
    const sharedTopic = activeTopic?.understand.some((lesson) => lesson.id === link.itemId) ? activeTopic : undefined
    const label = itemTitle ?? topicTitle ?? t.actions.backToPath
    openItem(
      { topicId: (sharedTopic ?? target.topic).id, phase: 'understand', itemId: target.lesson.id },
      sharedTopic ? view.areaId : target.topic.area,
      sharedTopic ? view.pathId : (target.topic.paths[0] ?? 'complete-beginner'),
      { view, label }
    )
  }

  function handleToolbarBack() {
    if (view.kind === 'item') {
      if (view.returnTo) {
        setView(view.returnTo.view)
      } else {
        setView({ kind: 'path', areaId: view.areaId, pathId: view.pathId })
      }
      return
    }
    if (view.kind === 'card') {
      setView({ kind: 'cards', areaId: view.areaId })
      return
    }
    if (view.kind === 'puzzle') {
      openPuzzles(view.areaId, view.filter)
      return
    }
    if (view.kind === 'placement' || view.kind === 'mockExam') {
      setView({ kind: 'area', areaId: view.areaId })
    }
  }

  const isConceptPath = (areaId: string, pathId: string) =>
    areaId === 'intermediate' || areaId === 'advanced' || pathId === 'complete-beginner'

  type Crumb = { label: string; onClick?: () => void }
  const crumbs: Crumb[] = [{ label: t.nav.homeLabel, onClick: openHome }]
  if (view.kind !== 'home') crumbs.push({ label: t.nav.library, onClick: openLibrary })
  if (view.kind === 'area') {
    crumbs.push({ label: currentAreaName })
  } else if (view.kind === 'puzzles' || view.kind === 'puzzle') {
    crumbs.push({ label: currentAreaName, onClick: () => openArea(view.areaId) })
    crumbs.push({ label: t.puzzles.title, onClick: () => openPuzzles(view.areaId, view.filter) })
    if (activePuzzle) crumbs.push({ label: resolveExerciseText(activePuzzle, locale).title })
  } else if (view.kind === 'mockExam') {
    crumbs.push({ label: currentAreaName, onClick: () => openArea(view.areaId) })
    crumbs.push({ label: t.mockExam.title })
  } else if (view.kind === 'cards' || view.kind === 'card' || view.kind === 'placement') {
    crumbs.push({ label: currentAreaName, onClick: () => openArea(view.areaId) })
    if (view.kind === 'card') {
      crumbs.push({ label: t.nav.cardsLabel, onClick: () => openCards(view.areaId) })
      crumbs.push({ label: activeCard ? resolveExerciseText(activeCard, locale).title : '' })
    } else {
      crumbs.push({ label: view.kind === 'cards' ? t.nav.cardsLabel : t.nav.placementLabel })
    }
  } else if (view.kind !== 'home' && view.kind !== 'library') {
    if (view.areaId === 'advanced' || !isConceptPath(view.areaId, view.pathId)) {
      crumbs.push({ label: currentAreaName, onClick: () => openArea(view.areaId) })
    }
    crumbs.push({
      label: t.path.titles[view.areaId === 'intermediate' ? 'intermediate' : view.pathId] ?? view.pathId,
      onClick: () => openPath(view.areaId, view.pathId)
    })
    if (view.kind !== 'path' && activeTopic && topicTitle) {
      crumbs.push({ label: topicTitle, onClick: () => openTopic(view.areaId, view.pathId, activeTopic.id) })
    }
    if (itemTitle) crumbs.push({ label: itemTitle })
  }

  // The pages between the library and a step lead one level up, to the crumb before their own.
  const parent = crumbs.at(-2)
  const back = parent?.onClick && <BackButton t={t} to={parent.label} onClick={parent.onClick} />

  const showToolbarBack =
    view.kind === 'item' || view.kind === 'card' || view.kind === 'puzzle' || view.kind === 'placement' || view.kind === 'mockExam'
  const toolbarBackLabel =
    view.kind === 'item' && !view.returnTo
      ? t.actions.backToPath
      : t.actions.back

  const renderBreadcrumbItem = (crumb: Crumb, idx: number): ReactNode => {
    const isLast = idx === crumbs.length - 1
    if (isLast) {
      return <strong>{crumb.label}</strong>
    }
    if (crumb.onClick) {
      return (
        <button type="button" className="breadcrumb-btn" onClick={crumb.onClick}>
          {crumb.label}
        </button>
      )
    }
    return <span>{crumb.label}</span>
  }

  // A course whose language the learner installs: offer the setup each time the course is opened from home.
  const [setupPrompt, setSetupPrompt] = useState<{ setup: LanguageSetup; commands: string[] } | null>(null)
  const setupChecked = useRef(new Set<string>())
  useEffect(() => {
    if (!currentLanguage) {
      setupChecked.current.clear()
      return
    }
    if (setupChecked.current.has(currentLanguage)) return
    let setup: LanguageSetup | undefined
    try {
      setup = getLanguage(currentLanguage).setup
    } catch {
      return
    }
    if (!setup) return
    let left = false
    void setup.status().then((status) => {
      if (left) return
      // Marked only once answered: a check cut short by leaving runs again next time.
      setupChecked.current.add(currentLanguage)
      if (status && !status.ready) setSetupPrompt({ setup: setup!, commands: status.commands })
    })
    // The learner may have left the course before the answer came.
    return () => {
      left = true
    }
  }, [currentLanguage])

  const showIntro =
    loaded &&
    view.kind === 'home' &&
    (introRequested || (!hasLearningActivity(progress) && !progress.profile?.introSeen))
  const updates = useUpdates(loaded && !showIntro, flushBeforeRestart)
  const dueTopics = getDueTopics(TOPICS, progress)

  /** What the button after a finished topic says. */
  function completeLabel(suggestion: NextSuggestion | null): string {
    if (!suggestion || suggestion.kind === 'practice-refresh') return t.actions.finishPath
    const { title, buttonLabel } = resolveSuggestionDetails(suggestion, allKnownTopics, locale, t)
    if (suggestion.kind !== 'next-topic') return suggestion.kind === 'due-cards' ? buttonLabel : title
    const next = allKnownTopics.find((topic) => topic.id === suggestion.topicId)
    return t.complete.continueWith(next ? resolveTopicText(next, locale).title : title)
  }

  /** A proven topic ends with its own page before it goes on. */
  function afterProof(suggestion: NextSuggestion | null): boolean {
    if (view.kind !== 'item' || view.ref.phase !== 'prove' || view.isTopicReview) return false
    setView({ kind: 'complete', areaId: view.areaId, pathId: view.pathId, topicId: view.ref.topicId, suggestion })
    return true
  }

  const activeCardIndex = view.kind === 'card' ? view.queue.indexOf(view.cardId) : -1

  return (
    <main>
      {!dialog && updates.notification}
      {setupPrompt && (
        <SetupDialog t={t} setup={setupPrompt.setup} commands={setupPrompt.commands} onClose={() => setSetupPrompt(null)} />
      )}
      {dialog === 'levels' && <LevelsDialog t={t} xp={totalXp(progress)} onClose={() => setDialog(null)} />}
      {dialog === 'settings' && (
        <SettingsDialog
          updates={updates.controls}
          t={t}
          locale={locale}
          preferences={preferences}
          hasPicture={Boolean(progress.profile?.picture)}
          notice={transferNotice}
          onExport={() => void handleExport()}
          onImport={() => void handleImport()}
          onRemovePicture={() => saveProfile({ picture: undefined })}
          onShowIntroduction={() => {
            setDialog(null)
            setIntroRequested(true)
            openHome()
          }}
          onClose={() => {
            setTransferNotice(null)
            setDialog(null)
          }}
        />
      )}
      <header className="toolbar">
        <div className="toolbar-left">
          <Logo />
          {showToolbarBack && (
            <button
              type="button"
              className="btn btn-small toolbar-back"
              onClick={handleToolbarBack}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10.5 3.5 6 8l4.5 4.5" />
              </svg>
              {toolbarBackLabel}
            </button>
          )}
          <nav className="breadcrumb" aria-label={t.breadcrumbAreaLabel}>
            {crumbs.map((crumb, idx) => (
              <Fragment key={`${crumb.label}-${idx}`}>
                {idx > 0 && (
                  <span className="sep" aria-hidden="true">
                    /
                  </span>
                )}
                {renderBreadcrumbItem(crumb, idx)}
              </Fragment>
            ))}
          </nav>
        </div>

        <div className="toolbar-controls">
          {(view.kind === 'home' || view.kind === 'library') && !showIntro && dueTopics.length > 0 && (
            <button
              type="button"
              className="btn btn-small"
              onClick={() => openTopicReview(dueTopics[0]!, dueTopics[0]!.area, dueTopics[0]!.paths[0]!)}
            >
              {t.nav.review(dueTopics.length)}
            </button>
          )}
          {activeExercise && !(view.kind === 'item' && view.isTopicReview) && (
            <div className="segmented" role="group" aria-label={t.modes.groupLabel}>
              <button
                type="button"
                className="seg-btn"
                aria-pressed={!retrying && activeExercise.mode === 'learn'}
                onClick={() => switchWorkspaceMode('learn')}
              >
                {t.modes.learn}
              </button>
              <button
                type="button"
                className="seg-btn"
                aria-pressed={retrying || activeExercise.mode === 'exam'}
                onClick={() => switchWorkspaceMode('exam')}
              >
                {t.modes.exam}
              </button>
            </div>
          )}
          {/* Home and the end of a topic show the level themselves, and nothing should count while you code. */}
          {(view.kind === 'library' || view.kind === 'area' || view.kind === 'path' || view.kind === 'topic') && (
            <LevelButton t={t} xp={totalXp(progress)} onClick={() => setDialog('levels')} />
          )}
          <button
            type="button"
            className="icon-btn"
            aria-label={t.nav.settings}
            title={t.nav.settings}
            aria-haspopup="dialog"
            onClick={() => setDialog('settings')}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M2 4.500h6M12 4.500h2M2 11.500h2M8 11.500h6" />
              <circle cx="10" cy="4.500" r="2" />
              <circle cx="6" cy="11.500" r="2" />
            </svg>
          </button>
        </div>
      </header>

      {showIntro && (
        <OnboardingView
          preferences={preferences}
          t={t}
          locale={locale}
          onStart={(areaId, pathId) => {
            closeIntro()
            const topics = getPathTopics(areaId, pathId)
            openItem(nextRecommendedItem(topics, progress) ?? firstItem(topics[0]!), areaId, pathId)
          }}
          onStartCheck={(areaId) => {
            closeIntro()
            openPlacement(areaId)
          }}
          onSkip={closeIntro}
        >
          <div className="setup-profile">
            <ProfileBox t={t} progress={progress} onSaveProfile={saveProfile}>
              <small>Choose a picture and enter your name. Both are optional.</small>
            </ProfileBox>
            <section className="box setup-updates">
              <h2><Icon name="download" size={26} /> Updates</h2>
              {updates.toggle}
              <small>You decide when to restart and install. You can change this in Settings.</small>
            </section>
          </div>
        </OnboardingView>
      )}

      {loaded && view.kind === 'home' && !showIntro && (
        <HomeView
          t={t}
          locale={locale}
          progress={progress}
          next={continueInfo(continueTarget())}
          isNew={!hasLearningActivity(progress) && !progress.lastItemId}
          onContinue={handleContinue}
          onOpenPath={openPath}
          onOpenTopic={openTopic}
          onOpenCards={openCards}
          onOpenPuzzles={openPuzzles}
          onOpenLibrary={openLibrary}
          onOpenLevels={() => setDialog('levels')}
          onOpenExercise={openExercise}
          onSaveProfile={saveProfile}
        />
      )}

      {loaded && view.kind === 'library' && (
        <LibraryView
          t={t}
          locale={locale}
          progress={progress}
          intermediatePath={intermediatePathFrom(progress.activeArea, progress.activePath)}
          onBack={openHome}
          onOpenArea={openArea}
          onOpenPath={openPath}
          onOpenTopic={openTopic}
          onOpenCards={openCards}
          onOpenPuzzles={openPuzzles}
          onOpenMockExam={openMockExam}
        />
      )}

      {view.kind === 'complete' && activeTopic && (
        <CompleteView
          t={t}
          locale={locale}
          topic={activeTopic}
          progress={progress}
          nextLabel={completeLabel(view.suggestion)}
          onNext={() =>
            view.suggestion && view.suggestion.kind !== 'practice-refresh'
              ? followSuggestion(view.suggestion)
              : openPath(view.areaId, view.pathId)
          }
          onHome={openHome}
          onOpenLevels={() => setDialog('levels')}
        />
      )}

      {loaded && view.kind === 'area' && (
        <AreaView
          back={back}
          t={t}
          locale={locale}
          areaId={view.areaId}
          progress={progress}
          onOpenPath={(pathId) => openPath(view.areaId, pathId)}
          onOpenCards={() => openCards(view.areaId)}
          onOpenPuzzles={() => openPuzzles(view.areaId)}
          onOpenPlacement={() => openPlacement(view.areaId)}
          onOpenMockExam={() => openMockExam(view.areaId)}
          onOpenIntermediate={openIntermediate}
          onReviewTopic={(topic) =>
            openTopicReview(topic, topic.area, topic.paths[0] ?? 'complete-beginner')
          }
        />
      )}

      {loaded && view.kind === 'path' && currentAreaMeta && (
        <PathView
          back={back}
          t={t}
          locale={locale}
          area={currentAreaMeta}
          language={pathLanguage ?? view.areaId}
          pathId={view.pathId}
          languageOptions={languageOptions}
          onSelectLanguage={(pathId) => openPath(view.areaId, pathId)}
          topics={pathTopics}
          allAreaTopics={allKnownTopics}
          progress={progress}
          suggestion={
            view.pathId === 'keep-learning'
              ? getNextSuggestion({
                  areaId: view.areaId,
                  pathId: view.pathId,
                  pathTopics,
                  allAreaTopics: allKnownTopics,
                  progress,
                  dueCardCount: areaDueCardCount
                })
              : null
          }
          onFollowSuggestion={followSuggestion}
          onOpenTopic={(topicId) => openTopic(view.areaId, view.pathId, topicId)}
          onOpenItem={(ref) => openItem(ref, view.areaId, view.pathId)}
          onReviewTopic={(topic) => openTopicReview(topic, view.areaId, view.pathId)}
          onOpenCards={() => openCards(view.areaId)}
          onOpenIntermediate={openIntermediate}
        />
      )}

      {loaded && view.kind === 'topic' && activeTopic && (
        <TopicView
          back={back}
          key={activeTopic.id}
          t={t}
          locale={locale}
          topic={activeTopic}
          progress={progress}
          onOpenItem={(ref) => openItem(ref, view.areaId, view.pathId)}
          onOpenTopic={(topic) => openTopic(topic.area, topic.paths[0]!, topic.id)}
          onReviewTopic={(topic) => openTopicReview(topic, view.areaId, view.pathId)}
          onToggleTopicUnderstood={handleToggleTopicUnderstood}
        />
      )}

      {loaded && view.kind === 'cards' && (
        <CardsView
          back={back}
          t={t}
          locale={locale}
          areaId={view.areaId}
          progress={progress}
          onSetCardMode={setCardMode}
          onStartSession={(queue, deckId) => openCardSession(view.areaId, queue, deckId)}
        />
      )}

      {loaded && view.kind === 'card' && activeCard && (
        <CardWorkspace
          key={activeCard.id}
          t={t}
          locale={locale}
          theme={resolved}
          card={activeCard}
          cardMode={progress.cardDefaultMode}
          initialDraft={progress.items[activeCard.id]?.draft}
          isUpdated={isItemUpdated(activeCard, progress)}
          reviewState={progress.reviews[activeCard.id]}
          position={{
            current: activeCardIndex >= 0 ? activeCardIndex + 1 : 1,
            total: Math.max(1, view.queue.length)
          }}
          hasNextCard={activeCardIndex >= 0 && activeCardIndex < view.queue.length - 1}
          onRecordReview={(cardId, rating, mode, code, nowMs, contentVersion) => {
            saveCardReview(cardId, rating, mode, code, nowMs, contentVersion)
            if (view.queue.length > 1 && activeCardIndex === view.queue.length - 1) playCue('deck')
          }}
          onAcknowledgeUpdate={acknowledgeUpdate}
          onDraftChange={updateDraft}
          onNextCard={() => {
            const nextId = view.queue[activeCardIndex + 1]
            if (nextId) {
              setLastItem(nextId)
              setView({ ...view, cardId: nextId })
            } else {
              openCards(view.areaId)
            }
          }}
          onBackToDecks={() => openCards(view.areaId)}
        />
      )}

      {loaded && view.kind === 'puzzles' && (
        <PuzzlesView
          back={back}
          t={t}
          locale={locale}
          areaId={view.areaId}
          areaName={currentAreaName}
          filter={view.filter}
          progress={progress}
          onFilter={(filter) => openPuzzles(view.areaId, filter)}
          onOpenPuzzle={(puzzleId) => openPuzzle(view.areaId, puzzleId, view.filter)}
        />
      )}

      {loaded && view.kind === 'puzzle' && activePuzzle && (
        <ExerciseWorkspace
          key={activePuzzle.id + (view.retry ?? 0)}
          t={t}
          locale={locale}
          theme={resolved}
          topic={puzzleTopic(activePuzzle)}
          exercise={retrying ? { ...activePuzzle, mode: 'exam' } : activePuzzle}
          onRetry={retryInExam}
          onExitRetry={retrying ? exitRetry : undefined}
          progress={progress}
          hasNextTopic={false}
          nextLabel={otherOpenPuzzles.length > 0 ? t.puzzles.next : t.puzzles.back}
          onComplete={completeItem}
          onDraftChange={updateDraft}
          onExamSubmit={submitExam}
          onExamReset={resetExam}
          onSlip={addSlip}
          onStartOver={beginAgain}
          onRate={rateItem}
          onAcknowledgeUpdate={acknowledgeUpdate}
          onSelectPhase={() => {}}
          onSelectExercise={() => {}}
          onNext={() =>
            otherOpenPuzzles.length > 0
              ? openPuzzle(view.areaId, pickAny(otherOpenPuzzles).id, view.filter)
              : openPuzzles(view.areaId, view.filter)
          }
        />
      )}

      {loaded && view.kind === 'mockExam' && (
        <MockExamView t={t} locale={locale} theme={resolved} areaId={view.areaId} progress={progress} onSave={saveMockExam} />
      )}

      {loaded && view.kind === 'placement' && (
        <PlacementView
          t={t}
          locale={locale}
          theme={resolved}
          areaId={view.areaId}
          onComplete={(result) => {
            savePlacement(result)
            setView({ kind: 'path', areaId: result.areaId, pathId: result.pathId })
          }}
          onCancel={() => openArea(view.areaId)}
        />
      )}

      {view.kind === 'item' && activeTopic && activeLesson && (
        <LessonView
          key={activeLesson.id}
          t={t}
          locale={locale}
          theme={resolved}
          topic={activeTopic}
          lesson={activeLesson}
          progress={progress}
          onComplete={completeItem}
          onAcknowledgeUpdate={acknowledgeUpdate}
          onDraftChange={updateDraft}
          onSelectPhase={(phase) => selectPhase(activeTopic, phase, view.areaId, view.pathId)}
          onNext={() => advanceAfter(activeLesson.id, view.areaId, view.pathId, getContentVersion(activeLesson))}
          onOpenHelpLink={openHelpLink}
          returnLabel={view.returnTo?.label}
          onReturn={view.returnTo ? () => setView(view.returnTo!.view) : undefined}
        />
      )}

      {view.kind === 'item' && activeTopic && activePredict && (
        <PredictView
          key={activePredict.id}
          t={t}
          locale={locale}
          theme={resolved}
          topic={activeTopic}
          predict={activePredict}
          progress={progress}
          nextSuggestionTitle={activeSuggestionDetails?.title}
          onComplete={completeItem}
          onAcknowledgeUpdate={acknowledgeUpdate}
          onSelectPhase={(phase) => selectPhase(activeTopic, phase, view.areaId, view.pathId)}
          onNext={() => advanceAfter(activePredict.id, view.areaId, view.pathId, getContentVersion(activePredict))}
          onOpenHelpLink={openHelpLink}
        />
      )}

      {view.kind === 'item' && activeTopic && activeExercise && (
        <ExerciseWorkspace
          t={t}
          locale={locale}
          theme={resolved}
          key={view.retry ?? 0}
          topic={activeTopic}
          exercise={retrying ? { ...activeExercise, mode: 'exam' } : activeExercise}
          onRetry={retryInExam}
          onExitRetry={retrying ? exitRetry : undefined}
          progress={progress}
          hasNextTopic={hasNextTopic}
          isTopicReview={view.isTopicReview}
          reviewSessionId={view.reviewSessionId}
          nextSuggestion={activeSuggestion}
          nextSuggestionTitle={activeSuggestionDetails?.title}
          nextSuggestionButtonLabel={activeSuggestionDetails?.buttonLabel}
          onComplete={completeItem}
          onDraftChange={updateDraft}
          onExamSubmit={submitExam}
          onExamReset={resetExam}
          onSlip={addSlip}
          onStartOver={beginAgain}
          onRate={rateItem}
          onAcknowledgeUpdate={acknowledgeUpdate}
          onTopicReview={saveTopicReview}
          onFollowSuggestion={(suggestion) => afterProof(suggestion) || followSuggestion(suggestion)}
          onSelectPhase={(phase) => selectPhase(activeTopic, phase, view.areaId, view.pathId)}
          onSelectExercise={(exercise) =>
            openItem(
              {
                topicId: activeTopic.id,
                phase: exercise.mode === 'learn' ? 'write' : 'prove',
                itemId: exercise.id
              },
              view.areaId,
              view.pathId
            )
          }
          onNext={() =>
            afterProof(null) || advanceAfter(activeExercise.id, view.areaId, view.pathId, getContentVersion(activeExercise))
          }
          onOpenHelpLink={openHelpLink}
        />
      )}
    </main>
  )
}
