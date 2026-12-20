import { closeCompletion } from '@codemirror/autocomplete'
import { isolateHistory } from '@codemirror/commands'
import { Compartment, EditorState } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { type KeyboardEvent, type MouseEvent, type SubmitEvent, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { resolveCoachText } from '../../content/exercises'
import { nextProveExercise } from '../../content/topics'
import { getLanguage, type Run } from '../../languages/runtime'
import type { CoachFinding } from '../../shared/coach'
import { type EditorMode, type Exercise, type ExerciseFile, filesToRun, resolveExerciseText, type TestRunResult } from '../../shared/exercise'
import type { Locale, Messages } from '../../shared/i18n'
import { costsRank, type Rank } from '../../shared/ranks'
import { type CodeState, isItemUpdated, isTopicMastered, type LearningProgress } from '../../shared/progress'
import type { NextSuggestion } from '../../shared/recommendations'
import {
  AGAIN_DELAY_MINUTES,
  type CardRating,
  gradeCardReview,
  type ReviewState,
  scheduleReview
} from '../../shared/srs'
import type { ResolvedTheme } from '../../shared/theme'
import { getContentVersion, type HelpLinkRef, resolveItemPackages, type Topic, type TopicPhase } from '../../shared/topic'
import type { Trace, TraceStep } from '../../shared/trace'
import { Icon } from './art'
import { RankAward } from './RankAward'
import { CoachPane } from './CoachPane'
import { goToLine, type LintTarget, showMarks } from './codeMarks'
import { createBaseEditorExtensions, modeEditorExtensions, readOnlyEditorExtensions } from './editorSetup'
import { createEditorTheme } from './editorTheme'
import { GraphBuilder } from './GraphBuilder'
import { PhaseBar } from './PhaseBar'
import { MAX_PLOTS, Plots } from './Plots'
import { SampleCode, SolutionSwitch } from './SolutionSwitch'
import { StepView } from './StepView'
import { TaskInputs } from './TaskInputs'
import { TaskPane } from './TaskPane'
import { TaskText } from './TaskText'
import { UpdateNoticeBanner } from './UpdateNoticeBanner'

const MAX_OUTPUT_CHARS = 50_000

/** The main file first, then the extra files in tab order. */
const fileList = (exercise: Exercise): ExerciseFile[] => [
  { name: getLanguage(exercise.language).mainFile, readOnly: false },
  ...exercise.extraFiles
]

/** The editable extra files of all files (name to text), in tab order. */
function editableOf(exercise: Exercise, all: Readonly<Record<string, string>>): Record<string, string> {
  return Object.fromEntries(exercise.extraFiles.filter((file) => !file.readOnly).map(({ name }) => [name, all[name]!]))
}

/** Every file as the editor starts: an unsaved edit, else the saved draft, else the starter. Read-only files never change. */
function contentsFor(
  exercise: Exercise,
  saved: { draft?: string; draftFiles?: Record<string, string> } | undefined,
  unsaved: Record<string, string> | undefined
): Record<string, string> {
  const main = getLanguage(exercise.language).mainFile
  return Object.fromEntries(
    fileList(exercise).map(({ name, readOnly }) => {
      const starter = name === main ? exercise.starterCode : exercise.starterFiles[name]!
      const savedText = name === main ? saved?.draft : saved?.draftFiles?.[name]
      return [name, readOnly ? starter : (unsaved?.[name] ?? savedText ?? starter)]
    })
  )
}

const isUntouched = (exercise: Exercise, contents: Record<string, string>) =>
  Object.entries(contentsFor(exercise, undefined, undefined)).every(([name, starter]) => contents[name] === starter)

/** Review and recording belong to the exact text of every editable file. */
const signatureOf = (code: string, draftFiles: Record<string, string> | undefined) =>
  draftFiles ? JSON.stringify([code, draftFiles]) : code

interface ExerciseWorkspaceProps {
  t: Messages
  locale: Locale
  theme: ResolvedTheme
  topic: Topic
  exercise: Exercise
  progress: LearningProgress
  hasNextTopic: boolean
  isTopicReview?: boolean
  reviewSessionId?: number
  nextSuggestion?: NextSuggestion | null
  nextSuggestionTitle?: string
  nextSuggestionButtonLabel?: string
  /** Says what onNext does, for an exercise outside of a path. */
  nextLabel?: string
  onComplete(itemId: string, contentVersion: number, solution?: CodeState): void
  onDraftChange(itemId: string, code: string, draftFiles?: Record<string, string>): void
  onExamSubmit(
    exerciseId: string,
    passed: boolean,
    code: string,
    contentVersion: number,
    draftFiles?: Record<string, string>
  ): void
  onRetry(): void
  onExitRetry?(): void
  onExamReset(exerciseId: string): void
  /** A failed check or an opened hint. */
  onSlip(exerciseId: string): void
  /** The learner empties the exercise to write it again. */
  onStartOver(exerciseId: string): void
  /** Rates the attempt that just passed. undefined: it earns no rank. */
  onRate(exerciseId: string, mode: EditorMode, hasRemark: boolean, retrying?: boolean): { rank: Rank; gained: number; xp: number } | undefined
  onAcknowledgeUpdate(itemId: string, contentVersion: number): void
  onTopicReview?(topicId: string, exerciseId: string, rating: CardRating, nowMs: number): void
  onFollowSuggestion?(suggestion: NextSuggestion): void
  onSelectPhase(phase: TopicPhase): void
  onSelectExercise(exercise: Exercise): void
  onNext(): void
  onOpenHelpLink?(link: HelpLinkRef): void
}

export function ExerciseWorkspace({
  t,
  locale,
  theme,
  topic,
  exercise,
  progress,
  hasNextTopic,
  isTopicReview = false,
  reviewSessionId,
  nextSuggestion,
  nextSuggestionTitle,
  nextSuggestionButtonLabel,
  nextLabel,
  onComplete,
  onDraftChange,
  onExamSubmit,
  onRetry,
  onExitRetry,
  onExamReset,
  onSlip,
  onStartOver,
  onRate,
  onAcknowledgeUpdate,
  onTopicReview,
  onFollowSuggestion,
  onSelectPhase,
  onSelectExercise,
  onNext,
  onOpenHelpLink
}: ExerciseWorkspaceProps) {
  const mode = exercise.mode
  // A rank retry is local to this workspace. Keep the normal draft and exam record intact.
  const retrying = Boolean(onExitRetry)
  const [retryLocked, setRetryLocked] = useState(false)
  const exerciseText = resolveExerciseText(exercise, locale)
  const language = getLanguage(exercise.language)
  const supportsTrace = Boolean(language.trace)
  const packages = resolveItemPackages(topic, exercise)
  const exerciseVersion = getContentVersion(exercise)
  const isUpdated = isItemUpdated(exercise, progress, topic.id)

  const mainName = language.mainFile
  const files = fileList(exercise)
  const hasFiles = exercise.extraFiles.length > 0
  const [initialFiles] = useState(() => contentsFor(exercise, retrying ? undefined : progress.items[exercise.id], undefined))
  const [testResults, setTestResults] = useState<Record<string, TestRunResult | undefined>>({})
  const [bottomTab, setBottomTab] = useState<'output' | 'tests' | 'steps' | 'graph'>(() =>
    !retrying && mode === 'exam' && progress.exams[exercise.id]?.submitted ? 'tests' : 'output'
  )
  // Both belong to the exact code they were made for and disappear from the editor when it changes.
  const [reviews, setReviews] = useState<Record<string, { code: string; findings: CoachFinding[] } | undefined>>({})
  // code is the signature of the files, files the text of every file (main file included) at that time.
  const [recording, setRecording] = useState<{
    code: string
    files: Record<string, string>
    trace: Trace | null
    ownGraph: boolean
  }>()
  const [stepIndex, setStepIndex] = useState(0)
  const [chosenTarget, setChosenTarget] = useState<string | null>()
  const [code, setCode] = useState(initialFiles[mainName]!)
  const [editedFiles, setEditedFiles] = useState(() => editableOf(exercise, initialFiles))
  const [activeFile, setActiveFile] = useState(mainName)
  const [hasRunOutput, setHasRunOutput] = useState(false)
  const [output, setOutput] = useState('')
  const [plots, setPlots] = useState<Uint8Array<ArrayBuffer>[]>([])
  const [status, setStatus] = useState<keyof typeof t.status>('idle')
  const [showSolution, setShowSolution] = useState(false)
  const [reviewOutcome, setReviewOutcome] = useState<{
    rating: CardRating
    nextReview: ReviewState
  } | null>(null)

  const [earned, setEarned] = useState<{ rank: Rank; gained: number; xp: number }>()

  const isExamSubmitted = retrying ? retryLocked : mode === 'exam' && Boolean(progress.exams[exercise.id]?.submitted)
  // An exercise nobody has started opens with its text large, to be read first. Moving on to another one keeps the size.
  const [largeTask, setLargeTask] = useState(() => !retrying && !isExamSubmitted && isUntouched(exercise, initialFiles))
  const canUseConsole = mode === 'learn' || isExamSubmitted
  const testResult = testResults[exercise.id]
  const saved = progress.items[exercise.id]
  const canCompare = Boolean(testResult?.passed || (!retrying && !reviewSessionId && (
    mode === 'learn' ? saved?.completed && saved.completedVersion === exerciseVersion
      : isExamSubmitted && progress.exams[exercise.id]?.passed
  )))
  const sampleShown = canCompare && showSolution
  const examPassed =
    testResult?.passed ?? (!retrying && isExamSubmitted ? progress.exams[exercise.id]?.passed : undefined)
  const review = reviews[exercise.id]
  const signature = signatureOf(code, hasFiles ? editedFiles : undefined)
  const reviewOutdated = review !== undefined && review.code !== signature
  const trace = recording?.code === signature ? recording.trace : undefined
  const currentStep = trace?.steps[stepIndex]
  const stepLine = bottomTab === (recording?.ownGraph ? 'graph' : 'steps') ? currentStep?.line : undefined
  const stepFile = currentStep?.file ?? mainName
  const stepCode = recording?.files[stepFile] ?? ''
  const shownFile = files.some((file) => file.name === activeFile) ? activeFile : mainName
  const shownFindings = review && !reviewOutdated && canUseConsole ? review.findings : []
  const findingsIn = (name: string) => shownFindings.filter((finding) => (finding.file ?? mainName) === name)
  const ownGraph = recording?.ownGraph ?? false
  const caseNames = [
    ...new Set([
      ...exercise.examples.map((example) => example.expression),
      // A broken constraint is listed like a test case, but there is no call to step through.
      ...(testResult?.cases.map((testCase) => testCase.name).filter((name) => !name.startsWith('Constraint: ')) ?? [])
    ])
  ]
  const target =
    chosenTarget === null || (chosenTarget !== undefined && caseNames.includes(chosenTarget))
      ? chosenTarget
      : (caseNames[0] ?? null)

  const sessionKey = `${exercise.id}:${reviewSessionId ?? 0}`
  const editorParent = useRef<HTMLDivElement>(null)
  const editor = useRef<EditorView>(null)
  // Per exercise: the editable files (main file included) as the learner left them.
  const drafts = useRef<Record<string, Record<string, string>>>({})
  // The editor state of every file of the loaded exercise: undo history and cursor survive a tab switch.
  // The state of the shown file is only current at the moment of a switch, so read the files with readFiles.
  const fileStates = useRef<Record<string, EditorState>>({})
  const loadedExercise = useRef(exercise)
  const activeFileRef = useRef(mainName)
  const lockedRef = useRef(false)
  const themeRef = useRef(theme)
  themeRef.current = theme
  const activeSessionKey = useRef(sessionKey)
  const onDraftChangeRef = useRef(onDraftChange)
  onDraftChangeRef.current = onDraftChange
  const onTopicReviewRef = useRef(onTopicReview)
  onTopicReviewRef.current = onTopicReview
  const latestResultRef = useRef<TestRunResult | undefined>(undefined)
  // Settles what a running test run still owes: stop, another exercise or leaving must not lose a slip or the rank.
  const settleRun = useRef<(() => void) | undefined>(undefined)
  const refocus = useRef(false)
  const activeOperationRef = useRef<'run' | 'test' | 'trace' | null>(null)
  const themeCompartment = useRef(new Compartment())
  const modeCompartment = useRef(new Compartment())
  const readOnlyCompartment = useRef(new Compartment())
  const languageCompartment = useRef(new Compartment())

  const outputElement = useRef<HTMLPreElement>(null)
  const run = useRef<Run>(null)
  const outputBuffer = useRef('')
  const outputFrame = useRef(0)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    const view = new EditorView({
      state: createFileStates(exercise, initialFiles, isExamSubmitted),
      parent: editorParent.current!
    })
    editor.current = view
    return () => {
      mounted.current = false
      if (outputFrame.current) cancelAnimationFrame(outputFrame.current)
      run.current?.stop()
      run.current = null
      settleRun.current?.()
      view.destroy()
      document.documentElement.dataset.mode = 'learn'
    }
  }, [])

  useEffect(() => {
    editor.current?.dispatch({
      effects: themeCompartment.current.reconfigure(createEditorTheme(theme))
    })
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    if (editor.current) {
      closeCompletion(editor.current)
      editor.current.dispatch({
        effects: modeCompartment.current.reconfigure(modeEditorExtensions(mode, language, lintTarget))
      })
    }
  }, [mode, language])

  useEffect(() => {
    if (activeSessionKey.current === sessionKey) return
    stopActiveRun()
    const startingFreshReview = Boolean(reviewSessionId)
    if (editor.current && loadedExercise.current.id !== exercise.id) {
      const left = loadedExercise.current
      const all = readFiles()
      drafts.current[left.id] = { [getLanguage(left.language).mainFile]: all[getLanguage(left.language).mainFile]!, ...editableOf(left, all) }
    }
    if (startingFreshReview) {
      delete drafts.current[exercise.id]
      setTestResults((prev) => ({ ...prev, [exercise.id]: undefined }))
      setReviews((prev) => ({ ...prev, [exercise.id]: undefined }))
    }
    activeSessionKey.current = sessionKey
    const nextLocked = !startingFreshReview && exercise.mode === 'exam' && Boolean(progress.exams[exercise.id]?.submitted)
    const nextContents = startingFreshReview
      ? contentsFor(exercise, undefined, undefined)
      : contentsFor(exercise, progress.items[exercise.id], drafts.current[exercise.id])

    clearOutput()
    setHasRunOutput(false)
    clearSteps()
    setShowSolution(false)
    setReviewOutcome(null)
    setEarned(undefined)
    setBottomTab(!startingFreshReview && (nextLocked || testResults[exercise.id]) ? 'tests' : 'output')
    loadExercise(exercise, nextContents, nextLocked)
  }, [exercise.id, reviewSessionId])

  useEffect(() => {
    const view = editor.current
    if (!view) return
    showMarks(view, findingsIn(shownFile), stepFile === shownFile ? stepLine : undefined)
  }, [review, reviewOutdated, canUseConsole, stepLine, stepFile, shownFile, signature])

  // The step shows its line in the tab of its file. The tab bar is the clearer place for the file name than the step text.
  useEffect(() => {
    if (stepLine !== undefined && stepFile !== activeFileRef.current) switchFile(stepFile)
  }, [stepLine, stepFile, recording])

  useEffect(() => {
    lockedRef.current = isExamSubmitted
    editor.current?.dispatch({
      effects: readOnlyCompartment.current.reconfigure(readOnlyEditorExtensions(lockedFor(activeFileRef.current)))
    })
  }, [isExamSubmitted])

  useEffect(() => {
    const element = outputElement.current
    if (element) element.scrollTop = element.scrollHeight
  }, [output, status, canUseConsole])

  // Check is disabled while the tests run and Submit goes away: when that dropped the focus, give it back.
  useEffect(() => {
    if (status !== 'idle' || !refocus.current) return
    refocus.current = false
    if (document.activeElement !== document.body) return
    const target = latestResultRef.current?.passed ? '.pass-panel .btn-primary' : '.action-bar .btn-primary-action'
    document.querySelector<HTMLElement>(target)?.focus({ preventScroll: true })
  }, [status])

  // Programs can print far more often than the screen refreshes, so render once per frame.
  function showOutput(text: string) {
    outputBuffer.current = text.slice(-MAX_OUTPUT_CHARS)
    outputFrame.current ||= requestAnimationFrame(() => {
      outputFrame.current = 0
      if (mounted.current) setOutput(outputBuffer.current)
    })
  }

  const appendOutput = (text: string) => showOutput(outputBuffer.current + text)

  function clearOutput() {
    showOutput('')
    setPlots([])
  }

  function stopActiveRun() {
    if (status === 'idle') return
    run.current?.stop()
    run.current = null
    settleRun.current?.()
    activeOperationRef.current = null
    setStatus('idle')
  }

  const lockedFor = (name: string) =>
    lockedRef.current || fileList(loadedExercise.current).some((file) => file.name === name && file.readOnly)

  /** The text of every file of the loaded exercise. */
  function readFiles(activeState = editor.current?.state): Record<string, string> {
    const all = Object.fromEntries(Object.entries(fileStates.current).map(([name, state]) => [name, state.doc.toString()]))
    if (activeState) all[activeFileRef.current] = activeState.doc.toString()
    return all
  }

  // Lint the shown file together with the others. A read-only file has nothing to lint.
  function lintTarget(): LintTarget {
    const ex = loadedExercise.current
    if (ex.extraFiles.length === 0) return {}
    const name = activeFileRef.current
    if (lockedFor(name)) return null
    const { [name]: _own, ...others } = readFiles()
    return { name, files: others }
  }

  /** One editor state per file of the exercise. Returns the state of the main file. */
  function createFileStates(ex: Exercise, contents: Record<string, string>, locked: boolean): EditorState {
    const exLanguage = getLanguage(ex.language)
    loadedExercise.current = ex
    lockedRef.current = locked
    activeFileRef.current = exLanguage.mainFile
    fileStates.current = Object.fromEntries(
      fileList(ex).map(({ name, readOnly }) => [
        name,
        EditorState.create({
          doc: contents[name],
          extensions: [
            createBaseEditorExtensions(t.editor.ariaLabel),
            languageCompartment.current.of(exLanguage.editorExtensions),
            modeCompartment.current.of(modeEditorExtensions(ex.mode, exLanguage, lintTarget)),
            readOnlyCompartment.current.of(readOnlyEditorExtensions(locked || readOnly)),
            themeCompartment.current.of(createEditorTheme(themeRef.current)),
            EditorView.updateListener.of((update) => {
              if (update.docChanged) edited(readFiles(update.state))
            })
          ]
        })
      ])
    )
    setCode(contents[exLanguage.mainFile]!)
    setEditedFiles(editableOf(ex, contents))
    return fileStates.current[exLanguage.mainFile]!
  }

  /** Keeps the unsaved edits and saves the draft. */
  function edited(all: Record<string, string>) {
    const ex = loadedExercise.current
    const main = getLanguage(ex.language).mainFile
    const extra = editableOf(ex, all)
    setCode(all[main]!)
    setEditedFiles(extra)
    drafts.current[ex.id] = { [main]: all[main]!, ...extra }
    if (!retrying) onDraftChangeRef.current(ex.id, all[main]!, ex.extraFiles.length > 0 ? extra : undefined)
  }

  /** Shows another exercise, or the same one again with the given texts. Undo history starts anew. */
  function loadExercise(ex: Exercise, contents: Record<string, string>, locked: boolean) {
    const view = editor.current
    if (!view) return
    closeCompletion(view)
    view.setState(createFileStates(ex, contents, locked))
    setActiveFile(getLanguage(ex.language).mainFile)
    edited(contents)
  }

  function revealEditor() {
    flushSync(() => setShowSolution(false))
    editor.current?.focus()
  }

  function switchFile(name: string) {
    const view = editor.current
    const next = fileStates.current[name]
    if (!view || !next || name === activeFileRef.current) return
    closeCompletion(view)
    fileStates.current[activeFileRef.current] = view.state
    activeFileRef.current = name
    view.setState(next)
    // The saved state may predate a theme change or the exam submission.
    view.dispatch({
      effects: [
        themeCompartment.current.reconfigure(createEditorTheme(themeRef.current)),
        readOnlyCompartment.current.reconfigure(readOnlyEditorExtensions(lockedFor(name)))
      ]
    })
    setActiveFile(name)
  }

  function switchExercise(event: MouseEvent<HTMLButtonElement>, target: Exercise) {
    const clicked = event.currentTarget
    const other = [...clicked.parentElement!.querySelectorAll('button')].find((b) => b !== clicked)
    flushSync(() => onSelectExercise(target))
    // At the first or last exercise the clicked button is now disabled and would drop the focus.
    if (clicked.disabled) other?.focus({ preventScroll: true })
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const at = files.findIndex((file) => file.name === shownFile)
    const last = files.length - 1
    const target =
      event.key === 'ArrowRight' ? (at === last ? 0 : at + 1)
      : event.key === 'ArrowLeft' ? (at === 0 ? last : at - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : undefined
    if (target === undefined) return
    event.preventDefault()
    switchFile(files[target]!.name)
    document.getElementById(`file-tab-${target}`)?.focus()
  }

  /** The files as the learner has them now: every file, the files to run, and the editable extra files to save. */
  function snapshot() {
    const all = readFiles()
    return {
      all,
      code: all[mainName]!,
      files: hasFiles ? filesToRun(exercise, all) : undefined,
      draftFiles: hasFiles ? editableOf(exercise, all) : undefined
    }
  }

  function clearSteps() {
    setRecording(undefined)
    setStepIndex(0)
    setChosenTarget(undefined)
  }

  function startNewExamAttempt() {
    stopActiveRun()
    clearSteps()
    const next = nextProveExercise(topic, exercise.id)
    delete drafts.current[next.id]
    onExamReset(next.id)
    setTestResults((prev) => ({ ...prev, [next.id]: undefined }))
    setReviews((prev) => ({ ...prev, [next.id]: undefined }))
    setHasRunOutput(false)
    setBottomTab('output')
    clearOutput()
    setShowSolution(false)
    setReviewOutcome(null)
    setEarned(undefined)
    activeSessionKey.current = `${next.id}:${reviewSessionId ?? 0}`
    loadExercise(next, contentsFor(next, undefined, undefined), false)
    onSelectExercise(next)
  }

  function resetCode() {
    if (status !== 'idle' || isExamSubmitted) return
    setTestResults((prev) => ({ ...prev, [exercise.id]: undefined }))
    setReviews((prev) => ({ ...prev, [exercise.id]: undefined }))
    clearSteps()
    setHasRunOutput(false)
    setShowSolution(false)
    setReviewOutcome(null)
    setEarned(undefined)
    setBottomTab('output')
    clearOutput()
    const view = editor.current
    if (!view) return
    closeCompletion(view)
    onStartOver(exercise.id)
    // A change instead of a new state: Ctrl+Z brings the code back after a reset by mistake.
    const starter = contentsFor(exercise, undefined, undefined)
    fileStates.current[activeFileRef.current] = view.state
    for (const [name, state] of Object.entries(fileStates.current)) {
      const text = starter[name]
      if (text === undefined || state.doc.toString() === text) continue
      const change = { changes: { from: 0, to: state.doc.length, insert: text }, annotations: isolateHistory.of('full') }
      if (name === activeFileRef.current) view.dispatch(change)
      else fileStates.current[name] = state.update(change).state
    }
    edited(readFiles())
  }

  function startRun() {
    if (sampleShown) revealEditor()
    if (!canUseConsole || status !== 'idle') return
    clearOutput()
    setHasRunOutput(false)
    setBottomTab('output')
    activeOperationRef.current = 'run'
    setStatus('running')
    const now = snapshot()
    run.current = language.run(
      now.code,
      {
        onLoadingPackages: () => {
          if (mounted.current) setStatus('loadingPackages')
        },
        onPackagesReady: () => {
          if (mounted.current) setStatus('running')
        },
        onOutput: appendOutput,
        onImage: (png) => {
          if (mounted.current) setPlots((prev) => [...prev, png].slice(-MAX_PLOTS))
        },
        onInputRequest: () => {
          if (mounted.current) setStatus('input')
        },
        onEnd: () => {
          run.current = null
          activeOperationRef.current = null
          if (!mounted.current) return
          setHasRunOutput(true)
          setStatus('idle')
        }
      },
      packages,
      now.files
    )
  }

  function startTests(lockExam: boolean) {
    if (sampleShown) revealEditor()
    if (status !== 'idle') return
    const targetId = exercise.id
    const { code: currentCode, files: filesForRun, draftFiles } = snapshot()
    const currentSignature = signatureOf(currentCode, draftFiles)
    const wasMastered = isTopicMastered(topic, progress)
    const prevTopicReview = progress.reviews[topic.id]
    latestResultRef.current = undefined
    refocus.current = true
    if (retrying) setRetryLocked(true)
    else if (lockExam) {
      onExamSubmit(targetId, false, currentCode, exerciseVersion, draftFiles)
    }
    setHasRunOutput(false)
    setReviewOutcome(null)
    setEarned(undefined)
    setBottomTab('tests')
    setTestResults((prev) => ({ ...prev, [targetId]: undefined }))
    setReviews((prev) => ({ ...prev, [targetId]: undefined }))
    activeOperationRef.current = 'test'
    setStatus('testing')
    // Without the coach there are no findings. The props and values here are those of this exercise, also when it is left.
    const settle = (findings: CoachFinding[] = []) => {
      if (settleRun.current !== settle) return
      settleRun.current = undefined
      const currentResult = latestResultRef.current
      // A locked exam that has no result yet is failed, and a failed attempt costs a slip.
      if (!currentResult) {
        if (lockExam && !retrying) onSlip(targetId)
        return
      }
      if (currentResult.passed) setEarned(onRate(targetId, mode, costsRank(findings), retrying))
      if (!retrying && lockExam && (wasMastered || currentResult.passed)) {
        const rating = gradeCardReview(currentResult, findings)
        const nowMs = Date.now()
        const nextReview = scheduleReview(prevTopicReview, rating, 'exam', nowMs)
        onTopicReviewRef.current?.(topic.id, targetId, rating, nowMs)
        setReviewOutcome({ rating, nextReview })
      }
    }
    settleRun.current = settle
    run.current = language.runTests(
      currentCode,
      { ...exercise, packages },
      {
        onLoadingPackages: () => {
          if (mounted.current) setStatus('loadingPackages')
        },
        onPackagesReady: () => {
          if (mounted.current) setStatus('testing')
        },
        onResult: (result) => {
          if (!mounted.current) return
          latestResultRef.current = result
          if (result.passed) setLargeTask(false)
          setTestResults((prev) => ({ ...prev, [targetId]: result }))
          if (!retrying && !result.passed) onSlip(targetId)
          if (lockExam && !retrying) {
            onExamSubmit(targetId, result.passed, currentCode, exerciseVersion, draftFiles)
          } else if (result.passed) {
            onComplete(targetId, exerciseVersion, { code: currentCode, ...(draftFiles ? { files: draftFiles } : {}) })
          }
        },
        onCoach: (findings) => {
          if (!mounted.current) return
          setReviews((prev) => ({ ...prev, [targetId]: { code: currentSignature, findings } }))
          settle(findings)
        },
        onEnd: () => {
          settleRun.current = undefined
          run.current = null
          activeOperationRef.current = null
          if (mounted.current) setStatus('idle')
        }
      },
      filesForRun
    )
  }

  /** With graphCode, the program runs with this code at the end: a graph of the learner and the call. */
  function startRecording(nextTarget: string | null, graphCode?: string) {
    if (sampleShown) revealEditor()
    if (!canUseConsole || status !== 'idle' || !language.trace) return
    const { all, code: currentCode, files: filesForRun, draftFiles } = snapshot()
    if (graphCode === undefined) setChosenTarget(nextTarget)
    setRecording(undefined)
    setStepIndex(0)
    setBottomTab(graphCode === undefined ? 'steps' : 'graph')
    activeOperationRef.current = 'trace'
    setStatus('recording')
    run.current = language.trace(
      graphCode === undefined ? currentCode : `${currentCode}\n${graphCode}`,
      exercise.testsCode,
      nextTarget,
      {
        onLoadingPackages: () => {
          if (mounted.current) setStatus('loadingPackages')
        },
        onPackagesReady: () => {
          if (mounted.current) setStatus('recording')
        },
        onTrace: (nextTrace) => {
          run.current = null
          activeOperationRef.current = null
          if (!mounted.current) return
          const lines = currentCode.split('\n').length
          const isAdded = (step: TraceStep) => (step.file ?? mainName) === mainName && step.line > lines
          // The added lines are not in the editor, so the steps begin with the call they make.
          const begin = nextTrace?.steps.findIndex(isAdded) ?? 0
          setRecording({
            code: signatureOf(currentCode, draftFiles),
            files: all,
            trace:
              nextTrace && graphCode !== undefined
                ? { ...nextTrace, steps: nextTrace.steps.slice(Math.max(begin, 0)).filter((step) => step.event !== 'line' || !isAdded(step)) }
                : nextTrace,
            ownGraph: graphCode !== undefined
          })
          setStatus('idle')
        }
      },
      packages,
      filesForRun
    )
  }

  function stop() {
    if (status === 'idle') return
    const op = activeOperationRef.current
    run.current?.stop()
    run.current = null
    settleRun.current?.()
    activeOperationRef.current = null
    setHasRunOutput(false)
    if (op === 'test' || status === 'testing') {
      const targetId = exercise.id
      // While the coach is still looking, the tests may already have a result.
      setTestResults((prev) => ({
        ...prev,
        [targetId]: prev[targetId] ?? { passed: false, cases: [], error: t.bottom.testStoppedError }
      }))
    } else if (op !== 'trace' && status !== 'recording') {
      appendOutput(`\n${t.bottom.stoppedMarker}\n`)
    }
    setStatus('idle')
  }

  function submitInput(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const line = String(new FormData(event.currentTarget).get('line'))
    appendOutput(line + '\n')
    setStatus('running')
    run.current!.sendInput(line)
  }

  const passedCount = testResult ? testResult.cases.filter((c) => c.passed).length : 0
  const exampleCall = exercise.examples[0]?.expression
  const noOutputLearn = t.bottom.noOutputLearn(exampleCall ? language.formatPrintExample(exampleCall) : undefined)
  const writeIndex = topic.write.findIndex((item) => item.id === exercise.id)
  const isProgram = exercise.form === 'program'
  const showNextBlock =
    (mode === 'learn' && testResult?.passed) ||
    (mode === 'exam' && isExamSubmitted && (examPassed === true || isTopicReview))
  const reviewRatingClass =
    reviewOutcome?.rating === 'solid'
      ? 'is-good'
      : reviewOutcome?.rating === 'works-but'
        ? 'is-inaccurate'
        : 'is-mistake'
  const reviewRatingLabel =
    reviewOutcome?.rating === 'solid'
      ? t.cards.ratingSolid
      : reviewOutcome?.rating === 'works-but'
        ? t.cards.ratingWorksBut
        : t.cards.ratingAgain

  const navigation = mode === 'learn' && topic.write.length > 1 && (
    <nav className="exercise-nav" aria-label={t.task.exerciseNavLabel}>
      <button
        type="button"
        className="btn btn-small"
        aria-label={t.task.previousExercise}
        disabled={writeIndex <= 0}
        onClick={(event) => switchExercise(event, topic.write[writeIndex - 1]!)}
      >
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 3.5 5.5 8l4.5 4.5" />
        </svg>
        {t.actions.previous}
      </button>
      <span className="exercise-nav-count">{t.task.exerciseCount(writeIndex + 1, topic.write.length)}</span>
      <button
        type="button"
        className="btn btn-small"
        aria-label={t.task.nextExercise}
        disabled={writeIndex === topic.write.length - 1}
        onClick={(event) => switchExercise(event, topic.write[writeIndex + 1]!)}
      >
        {t.actions.next}
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 3.5 10.5 8 6 12.5" />
        </svg>
      </button>
    </nav>
  )

  return (
    <div className="workspace">
      <TaskPane
        t={t}
        title={exerciseText.title}
        large={largeTask}
        onLargeChange={setLargeTask}
        focusCode={revealEditor}
        navigation={largeTask && navigation}
        meta={
          onExitRetry ? (
            <div className="exam-status-row">
              <span className="exam-badge">Exam retry</span>
              <button className="btn btn-small" onClick={onExitRetry}>Exit retry</button>
            </div>
          ) : exercise.kind === 'puzzle' ? (
            <div className="exam-status-row">
              <Icon name={exercise.difficulty!} size={26} />
              <span className="exam-badge">
                {t.puzzles.difficulties[exercise.difficulty!]} · {t.puzzles.categories[exercise.category!]}
              </span>
            </div>
          ) : mode === 'learn' ? (
            <PhaseBar t={t} topic={topic} progress={progress} activePhase="write" onSelectPhase={onSelectPhase} />
          ) : (
            <div className="exam-status-row">
              <span className="exam-badge">
                {!isExamSubmitted
                  ? isTopicReview
                    ? t.topicReview.examBadgeOpen
                    : t.task.examBadgeOpen
                  : examPassed === true
                    ? t.task.examBadgePassed
                    : examPassed === false
                      ? t.task.examBadgeFailed
                      : t.task.examBadgeChecking}
              </span>
            </div>
          )
        }
      >
        {exercise.task === 'fix' && <span className="fix-badge">{t.task.fixBadge}</span>}
        {packages.length > 0 && (
          <div className="package-row" title={t.topicMap.packageOnDemandTitle}>
            {packages.map((pkg) => (
              <span key={pkg} className="package-badge">
                {pkg}
              </span>
            ))}
          </div>
        )}
        {isUpdated && (
          <UpdateNoticeBanner
            t={t}
            kind="item"
            version={exerciseVersion}
            note={exerciseText.updatedNote}
            onMarkSeen={() => onAcknowledgeUpdate(exercise.id, exerciseVersion)}
          />
        )}
        <TaskText markdown={exerciseText.taskMarkdown} />
        {mode === 'learn' && (exercise.helpLink ?? topic.helpLink) && onOpenHelpLink && (
          <button
            type="button"
            className="link-btn help-link-btn"
            onClick={() => onOpenHelpLink((exercise.helpLink ?? topic.helpLink)!)}
          >
            {(exercise.helpLink ?? topic.helpLink)!.kind === 'beginner'
              ? t.help.feelingStuckFullExplanation
              : t.help.openConceptLesson}
          </button>
        )}

        <TaskInputs inputs={exercise.inputs} t={t} />

        {exercise.examples.length > 0 && (
          <div className="task-examples" aria-label={t.task.examplesLabel}>
            <div className="section-label">{t.task.examplesLabel}</div>
            <ul className="example-list">
              {exercise.examples.map((example) => (
                <li key={example.expression} className="example-chip">
                  {example.expected.includes('\n') ? (
                    <div className="example-block">
                      <code>{example.expression}</code>
                      <pre className="example-output">{example.expected}</pre>
                    </div>
                  ) : (
                    <code>
                      {example.expression} → {example.expected}
                    </code>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {mode === 'exam' && (
          <p className="exam-note">
            {!isExamSubmitted ? t.task.examNoteOpen : t.task.examNoteSubmitted}
          </p>
        )}

        {mode === 'exam' && isExamSubmitted && reviewOutcome && (
          <div className={`card-review-banner ${reviewRatingClass}`} role="status">
            <div className="card-review-head">
              <strong>{reviewRatingLabel}</strong>
            </div>
            <p>
              {reviewOutcome.rating === 'again'
                ? t.cards.nextReviewMinutes(AGAIN_DELAY_MINUTES)
                : t.cards.nextReviewDays(reviewOutcome.nextReview.intervalDays)}
            </p>
          </div>
        )}

        {!largeTask && navigation}
        {showNextBlock && (
          <div className="pass-panel">
            {earned && (
              <RankAward controlsPanel t={t} rank={earned.rank} gained={earned.gained} xp={earned.xp} />
            )}
            <div className="pass-actions">
              {canCompare && (
                <button
                  type="button"
                  className="btn view-solution"
                  onClick={() => {
                    setLargeTask(false)
                    if (sampleShown) revealEditor()
                    else setShowSolution(true)
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 10s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6Z" />
                    <circle cx="10" cy="10" r="2.7" />
                  </svg>
                  {sampleShown ? 'Back to my code' : 'View solution'}
                </button>
              )}
              {earned && !retrying && !isTopicReview && saved?.rank !== 'SS' && (
                <button type="button" className="btn exam-retry" onClick={onRetry} disabled={status !== 'idle'}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 2v4h4M2.4 6a6 6 0 1 1 0 4" />
                  </svg>
                  Retry in exam mode
                </button>
              )}
              {nextSuggestion && onFollowSuggestion ? (
                <div className="next-suggestion-card">
                  <div className="next-suggestion-head">
                    <span className="section-label">{t.suggestions.heading}</span>
                    <span className="suggestion-kind-badge">{t.suggestions.kinds[nextSuggestion.kind]}</span>
                  </div>
                  {nextSuggestionTitle && <p className="next-suggestion-label">{nextSuggestionTitle}</p>}
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onFollowSuggestion(nextSuggestion)}
                  >
                    {nextSuggestionButtonLabel ?? t.suggestions.continueButton}
                  </button>
                </div>
              ) : (
                <div className="task-next-row">
                  <button type="button" className="btn btn-primary" onClick={onNext}>
                    {nextLabel ?? (!retrying && mode === 'exam' ? (hasNextTopic ? t.actions.nextTopic : t.actions.finishPath) : t.actions.next)}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </TaskPane>

      <div className="work-column">
        <div className="action-bar">
          <div className="action-buttons">
            {mode === 'learn' && (
              <>
                <button
                  type="button"
                  className="btn btn-primary btn-primary-action"
                  onClick={() => startTests(false)}
                  disabled={status !== 'idle'}
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3.2 8.4 6.5 11.7 13 4.5" />
                  </svg>
                  {t.actions.check}
                </button>
                <button
                  type="button"
                  className="btn"
                  title={t.actions.runTooltip}
                  onClick={startRun}
                  disabled={status !== 'idle'}
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4.5 3.2 12.5 8l-8 4.8V3.2Z" />
                  </svg>
                  {t.actions.run}
                </button>
                <button type="button" className="btn" onClick={stop} disabled={status === 'idle'}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="4" width="8" height="8" rx="1" />
                  </svg>
                  {t.actions.stop}
                </button>
                <button type="button" className="btn" onClick={resetCode} disabled={status !== 'idle'}>
                  {t.actions.reset}
                </button>
              </>
            )}

            {mode === 'exam' && !isExamSubmitted && (
              <>
                <button
                  type="button"
                  className="btn btn-primary btn-primary-action"
                  onClick={() => startTests(true)}
                  disabled={status !== 'idle'}
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3.2 8.4 6.5 11.7 13 4.5" />
                  </svg>
                  {t.actions.submit}
                </button>
                <button type="button" className="btn" onClick={stop} disabled={status === 'idle'}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="4" width="8" height="8" rx="1" />
                  </svg>
                  {t.actions.stop}
                </button>
              </>
            )}

            {mode === 'exam' && isExamSubmitted && (
              <>
                <span className="locked-pill">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                    <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                  </svg>
                  {t.task.codeLocked}
                </span>
                <button
                  type="button"
                  className="btn"
                  title={t.actions.runTooltip}
                  onClick={startRun}
                  disabled={status !== 'idle'}
                >
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4.5 3.2 12.5 8l-8 4.8V3.2Z" />
                  </svg>
                  {t.actions.run}
                </button>
                <button type="button" className="btn" onClick={stop} disabled={status === 'idle'}>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="4" width="8" height="8" rx="1" />
                  </svg>
                  {t.actions.stop}
                </button>
                <button type="button" className="btn btn-primary" onClick={retrying ? onRetry : startNewExamAttempt}>
                  {t.actions.newAttempt}
                </button>
              </>
            )}
            {canCompare && <SolutionSwitch t={t} showing={showSolution} onChange={(show) => show ? setShowSolution(true) : revealEditor()} />}
          </div>

          <span className="status-text" role="status">
            {t.status[status]}
          </span>
        </div>

        <div className={canUseConsole ? 'editor-row has-coach' : 'editor-row'}>
          <div className={hasFiles ? 'editor-col has-tabs' : 'editor-col'}>
            {hasFiles && (
              <div className="file-tabs" role="tablist" aria-label={t.files.tabsLabel} onKeyDown={onTabKeyDown}>
                {files.map(({ name, readOnly }, index) => {
                  const selected = name === shownFile
                  const remarks = findingsIn(name).length
                  return (
                    <button
                      key={name}
                      type="button"
                      role="tab"
                      id={`file-tab-${index}`}
                      className="bottom-tab file-tab"
                      aria-selected={selected}
                      aria-controls="file-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => switchFile(name)}
                    >
                      {name}
                      {readOnly && <span className="file-tab-note">{t.files.readOnly}</span>}
                      {remarks > 0 && (
                        <>
                          <span className="tab-count" aria-hidden="true">
                            {remarks}
                          </span>
                          <span className="visually-hidden">{t.files.remarks(remarks)}</span>
                        </>
                      )}
                    </button>
                  )
                })}
              </div>
            )}
            <div
              className="editor"
              ref={editorParent}
              id={hasFiles ? 'file-panel' : undefined}
              role={hasFiles ? 'tabpanel' : undefined}
              aria-labelledby={hasFiles ? `file-tab-${files.findIndex((file) => file.name === shownFile)}` : undefined}
              hidden={sampleShown}
            />
            {sampleShown && <SampleCode t={t} key={shownFile} code={exercise.solutionFiles[shownFile] ?? exercise.solutionCode} language={exercise.language} />}
          </div>
          {canUseConsole && (
            <CoachPane
              onYourCode={sampleShown ? revealEditor : undefined}
              t={t}
              findings={review?.findings}
              result={testResult}
              busy={status !== 'idle'}
              outdated={reviewOutdated}
              textOf={(finding) => resolveCoachText(exercise, finding, locale)}
              mainFile={hasFiles ? mainName : undefined}
              onGoToLine={(line, file) => {
                revealEditor()
                switchFile(file ?? mainName)
                goToLine(editor.current!, line)
              }}
              onShowSteps={supportsTrace ? (nextTarget) => startRecording(nextTarget) : undefined}
              onHint={mode === 'learn' && testResult && !testResult.passed ? () => onSlip(exercise.id) : undefined}
            />
          )}
        </div>

        <div className="bottom-pane">
          {!canUseConsole ? (
            <div className="exam-locked">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
              </svg>
              <span>{t.bottom.examLockedNotice}</span>
            </div>
          ) : (
            <>
              <div className="bottom-tabs" role="tablist" aria-label={t.bottom.tabsLabel}>
                <button
                  type="button"
                  role="tab"
                  id="tab-tests"
                  className="bottom-tab"
                  aria-selected={bottomTab === 'tests'}
                  aria-controls="panel-tests"
                  onClick={() => setBottomTab('tests')}
                >
                  {t.bottom.testsTab}
                  {testResult && testResult.cases.length > 0 && (
                    <span className={testResult.passed ? 'tab-count is-pass' : 'tab-count is-fail'}>
                      {passedCount}/{testResult.cases.length}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-output"
                  className="bottom-tab"
                  aria-selected={bottomTab === 'output'}
                  aria-controls="panel-output"
                  onClick={() => setBottomTab('output')}
                >
                  {t.bottom.outputTab}
                </button>
                {supportsTrace && (
                  <button
                    type="button"
                    role="tab"
                    id="tab-steps"
                    className="bottom-tab"
                    aria-selected={bottomTab === 'steps'}
                    aria-controls="panel-steps"
                    onClick={() => setBottomTab('steps')}
                  >
                    {t.bottom.stepsTab}
                  </button>
                )}
                {supportsTrace && exercise.graphCall && (
                  <button
                    type="button"
                    role="tab"
                    id="tab-graph"
                    className="bottom-tab"
                    aria-selected={bottomTab === 'graph'}
                    aria-controls="panel-graph"
                    onClick={() => setBottomTab('graph')}
                  >
                    {t.bottom.graphTab}
                  </button>
                )}
              </div>

              <section
                id="panel-tests"
                role="tabpanel"
                aria-labelledby="tab-tests"
                className="test-results"
                aria-label={t.bottom.testsRegionLabel}
                hidden={bottomTab !== 'tests'}
              >
                {!testResult ? (
                  <p className="tests-empty">
                    {status === 'testing' ? (
                      t.bottom.testsRunning
                    ) : (
                      <>
                        {t.bottom.testsEmptyBefore}
                        <strong>{t.bottom.testsEmptyAction}</strong>
                        {t.bottom.testsEmptyAfter}
                      </>
                    )}
                  </p>
                ) : (
                  <>
                    <div className="test-results-head">
                      <span>
                        {testResult.cases.length > 0
                          ? t.bottom.testsSummary(passedCount, testResult.cases.length)
                          : t.bottom.testsFailedHeader}
                      </span>
                      <span className={testResult.passed ? 'result-tag is-pass' : 'result-tag is-fail'}>
                        {testResult.passed ? t.bottom.passedTag : t.bottom.failedTag}
                      </span>
                    </div>

                    {testResult.error && (
                      <div className="test-error" role="alert">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                          <circle cx="8" cy="8" r="5.5" />
                          <path d="M8 5.2v3.3M8 10.8h.01" />
                        </svg>
                        <span>{testResult.error}</span>
                      </div>
                    )}

                    {testResult.cases.length > 0 && (
                      <ul className="test-list">
                        {testResult.cases.map((testCase) => (
                          <li
                            key={testCase.name}
                            className={testCase.passed ? 'test-item is-pass' : 'test-item is-fail'}
                          >
                            <div className="test-item-head">
                              {testCase.passed ? (
                                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M3.2 8.4 6.5 11.7 13 4.5" />
                                </svg>
                              ) : (
                                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                                  <path d="m4.2 4.2 7.6 7.6M11.8 4.2l-7.6 7.6" />
                                </svg>
                              )}
                              <span className="test-name">
                                <code>{testCase.name}</code>
                              </span>
                            </div>
                            {(testCase.actual !== undefined || testCase.expected !== undefined || testCase.error) && (
                              <div className="test-values">
                                {testCase.actual !== undefined && (
                                  <span className="test-detail">
                                    {t.bottom.yourResultLabel}:{' '}
                                    {testCase.output ? (
                                      <pre className="test-output-block">{testCase.actual.trimEnd()}</pre>
                                    ) : (
                                      <code>{testCase.actual}</code>
                                    )}
                                  </span>
                                )}
                                {testCase.expected !== undefined && (
                                  <span className="test-detail">
                                    {t.bottom.expectedLabel}:{' '}
                                    {testCase.output ? (
                                      <pre className="test-output-block">{testCase.expected.trimEnd()}</pre>
                                    ) : (
                                      <code>{testCase.expected}</code>
                                    )}
                                  </span>
                                )}
                                {testCase.error && <span className="test-message">{testCase.error}</span>}
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </section>

              {supportsTrace && (
                <section
                  id="panel-steps"
                  role="tabpanel"
                  aria-labelledby="tab-steps"
                  className="steps-panel"
                  hidden={bottomTab !== 'steps'}
                >
                  <StepView
                    t={t}
                    trace={ownGraph ? undefined : trace}
                    code={stepCode}
                    index={stepIndex}
                    busy={status !== 'idle'}
                    caseNames={caseNames}
                    target={target}
                    onTargetChange={setChosenTarget}
                    onRecord={() => startRecording(target)}
                    onIndexChange={setStepIndex}
                  />
                </section>
              )}

              {supportsTrace && exercise.graphCall && (
                <section
                  id="panel-graph"
                  role="tabpanel"
                  aria-labelledby="tab-graph"
                  className="steps-panel"
                  hidden={bottomTab !== 'graph'}
                >
                  <GraphBuilder
                    t={t}
                    language={language}
                    call={exercise.graphCall}
                    busy={status !== 'idle'}
                    onRun={(graphCode) => startRecording(null, graphCode)}
                  >
                    {ownGraph && trace !== undefined && (
                      <StepView
                        t={t}
                        trace={trace}
                        code={stepFile === mainName ? code : stepCode}
                        index={stepIndex}
                        busy={status !== 'idle'}
                        caseNames={[]}
                        target={null}
                        onTargetChange={() => {}}
                        onRecord={() => {}}
                        onIndexChange={setStepIndex}
                        hideTargetSelector
                        actions={
                          <button type="button" className="btn btn-small" onClick={() => setRecording(undefined)}>
                            {t.graph.edit}
                          </button>
                        }
                      />
                    )}
                  </GraphBuilder>
                </section>
              )}

              <section
                id="panel-output"
                role="tabpanel"
                aria-labelledby="tab-output"
                className={plots.length > 0 ? 'output has-plots' : 'output'}
                aria-label={t.bottom.outputRegionLabel}
                hidden={bottomTab !== 'output'}
              >
                {hasRunOutput && status === 'idle' && plots.length === 0 && output === '' && outputBuffer.current === '' && (
                  <p className="output-hint">
                    {mode === 'learn' ? (
                      isProgram ? (
                        t.bottom.noOutputProgram(language.printCallLabel)
                      ) : (
                        <>
                          {noOutputLearn.before}
                          {noOutputLearn.code ? <code>{noOutputLearn.code}</code> : null}
                          {noOutputLearn.after}
                          {noOutputLearn.action ? <strong>{noOutputLearn.action}</strong> : null}
                          {noOutputLearn.tail}
                        </>
                      )
                    ) : (
                      <>
                        {t.bottom.noOutputExamBefore}
                        <strong>{t.bottom.noOutputExamTab}</strong>
                        {t.bottom.noOutputExamAfter}
                      </>
                    )}
                  </p>
                )}
                <pre ref={outputElement} tabIndex={0}>
                  {output}
                </pre>
                <Plots images={plots} label={t.bottom.plotLabel} />
                {status === 'input' && (
                  <form onSubmit={submitInput}>
                    <input
                      name="line"
                      aria-label={t.bottom.inputLabel}
                      maxLength={language.maxInputChars}
                      autoComplete="off"
                      autoFocus
                    />
                    <button type="submit" className="btn">
                      {t.actions.sendInput}
                    </button>
                  </form>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
