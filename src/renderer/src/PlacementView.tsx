import { Compartment } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { getArea, resolveAreaName } from '../../content/exercises'
import { getPlacementPack } from '../../content/placement'
import { getPathTopics, intermediatePathFrom } from '../../content/topics'
import { getLanguage, type Run } from '../../languages/runtime'
import type { Locale, Messages } from '../../shared/i18n'
import {
  type KnowsLanguageLevel,
  MAX_PLACEMENT_ERRORS,
  type PlacementRecommendation,
  type PlacementResult,
  recommendPlacement
} from '../../shared/placement'
import type { ResolvedTheme } from '../../shared/theme'
import { resolveTopicText, sameOutputText } from '../../shared/topic'
import { createBaseEditorExtensions, modeEditorExtensions, readOnlyEditorExtensions } from './editorSetup'
import { createEditorTheme } from './editorTheme'
import { renderInline } from './TaskText'

interface PlacementViewProps {
  t: Messages
  locale: Locale
  theme: ResolvedTheme
  areaId: string
  onComplete(result: PlacementResult): void
  onCancel(): void
}

export function PlacementView({
  t,
  locale,
  theme,
  areaId,
  onComplete,
  onCancel
}: PlacementViewProps) {
  const area = getArea(areaId)
  const areaName = resolveAreaName(areaId, locale)
  const pack = getPlacementPack(areaId)
  const tasks = pack?.tasks ?? []
  const language = getLanguage(pack?.language ?? area?.language ?? 'python')

  const pathOptions = [
    ...(areaId === 'python' ? [{ areaId: 'python', pathId: 'complete-beginner' }] : []),
    ...Object.keys(area?.paths ?? {})
      .filter((pathId) => pathId !== 'complete-beginner')
      .map((pathId) => ({ areaId, pathId })),
    ...(areaId !== 'python' ? [{ areaId: 'python', pathId: 'complete-beginner' }] : []),
    { areaId: 'intermediate', pathId: intermediatePathFrom(areaId) }
  ]

  const initialRec = recommendPlacement({ hasProgrammed: true, knowsLanguage: 'no' }, 0, areaId)

  const [stage, setStage] = useState<'intake' | 'quiz' | 'result'>('intake')
  const [hasProgrammed, setHasProgrammed] = useState<boolean | null>(null)
  const [knowsLanguage, setKnowsLanguage] = useState<KnowsLanguageLevel>('no')

  const [taskIndex, setTaskIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [skipped, setSkipped] = useState(false)
  const [stoppedEarly, setStoppedEarly] = useState(false)

  const [predictGuess, setPredictGuess] = useState('')
  const [taskChecked, setTaskChecked] = useState(false)
  const [taskPassed, setTaskPassed] = useState(false)
  const [checking, setChecking] = useState(false)

  const [recommendation, setRecommendation] = useState<PlacementRecommendation>(initialRec)
  const [selectedPathKey, setSelectedPathKey] = useState(`${initialRec.areaId}::${initialRec.pathId}`)
  const [selectedTopicFolder, setSelectedTopicFolder] = useState(initialRec.topicFolder)

  const editorParent = useRef<HTMLDivElement>(null)
  const editor = useRef<EditorView | null>(null)
  const themeCompartment = useRef(new Compartment())
  const activeRun = useRef<Run | null>(null)
  const mounted = useRef(true)

  const currentTask = tasks[taskIndex]

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      activeRun.current?.stop()
      activeRun.current = null
    }
  }, [])

  useEffect(() => {
    if (stage !== 'quiz' || !currentTask || !editorParent.current) return
    const initialDoc = currentTask.kind === 'predict' ? currentTask.code : currentTask.starterCode
    const isReadOnly = currentTask.kind === 'predict'
    const view = new EditorView({
      doc: initialDoc,
      parent: editorParent.current,
      extensions: [
        createBaseEditorExtensions(t.editor.ariaLabel),
        language.editorExtensions,
        modeEditorExtensions('exam', language),
        readOnlyEditorExtensions(isReadOnly),
        themeCompartment.current.of(createEditorTheme(theme))
      ]
    })
    editor.current = view
    return () => {
      activeRun.current?.stop()
      activeRun.current = null
      view.destroy()
      editor.current = null
    }
  }, [stage, currentTask?.id])

  useEffect(() => {
    editor.current?.dispatch({
      effects: themeCompartment.current.reconfigure(createEditorTheme(theme))
    })
  }, [theme])

  function applyRecommendation(rec: PlacementRecommendation) {
    setRecommendation(rec)
    setSelectedPathKey(`${rec.areaId}::${rec.pathId}`)
    setSelectedTopicFolder(rec.topicFolder)
  }

  function handleBeginnerChoice() {
    setHasProgrammed(false)
    setKnowsLanguage('no')
    setSkipped(true)
    setStoppedEarly(false)
    setScore(0)
    setAnswered(0)
    applyRecommendation(recommendPlacement({ hasProgrammed: false, knowsLanguage: 'no' }, 0, areaId))
    setStage('result')
  }

  function handleSkipManual() {
    setSkipped(true)
    setStoppedEarly(false)
    setScore(0)
    setAnswered(0)
    const fallback = recommendPlacement({ hasProgrammed: true, knowsLanguage }, 0, areaId)
    applyRecommendation(fallback)
    setStage('result')
  }

  function startQuiz() {
    setTaskIndex(0)
    setScore(0)
    setMistakes(0)
    setAnswered(0)
    setSkipped(false)
    setStoppedEarly(false)
    setPredictGuess('')
    setTaskChecked(false)
    setTaskPassed(false)
    setStage('quiz')
  }

  function finishQuiz(finalScore: number, finalMistakes: number) {
    const didStopEarly = finalMistakes >= MAX_PLACEMENT_ERRORS
    setStoppedEarly(didStopEarly)
    const rec = recommendPlacement({ hasProgrammed: true, knowsLanguage }, finalScore, areaId)
    applyRecommendation(rec)
    setStage('result')
  }

  function recordOutcome(passed: boolean) {
    setTaskChecked(true)
    setTaskPassed(passed)
    setAnswered((prev) => prev + 1)
    if (passed) {
      setScore((prev) => prev + 1)
    } else {
      setMistakes((prev) => prev + 1)
    }
  }

  function handleCheckPredict(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!currentTask || currentTask.kind !== 'predict' || taskChecked) return
    const passed = sameOutputText(predictGuess, currentTask.expectedOutput)
    recordOutcome(passed)
  }

  function handleCheckWrite() {
    if (!currentTask || currentTask.kind !== 'write' || taskChecked || checking) return
    const userCode = editor.current?.state.doc.toString() ?? currentTask.starterCode
    setChecking(true)
    let passedResult = false
    activeRun.current = language.runTests(
      userCode,
      {
        testsCode: currentTask.testsCode,
        solutionCode: currentTask.solutionCode,
        commonMistakes: [],
        idioms: []
      },
      {
        onResult: (result) => {
          passedResult = result.passed
        },
        onCoach: () => {},
        onEnd: () => {
          activeRun.current = null
          if (!mounted.current) return
          setChecking(false)
          recordOutcome(passedResult)
        }
      }
    )
  }

  function handleAdvance() {
    if (mistakes >= MAX_PLACEMENT_ERRORS || taskIndex >= tasks.length - 1) {
      finishQuiz(score, mistakes)
      return
    }
    setTaskIndex((prev) => prev + 1)
    setPredictGuess('')
    setTaskChecked(false)
    setTaskPassed(false)
  }

  function handleApply() {
    const [nextAreaId, nextPathId] = selectedPathKey.split('::')
    onComplete({
      areaId: nextAreaId || recommendation.areaId,
      pathId: nextPathId || recommendation.pathId,
      topicFolder: selectedTopicFolder,
      score,
      answered,
      total: tasks.length,
      skipped,
      stoppedEarly,
      completedAt: new Date().toISOString()
    })
  }

  const [selectedAreaId, selectedPathId] = selectedPathKey.split('::')
  const availableTopics = getPathTopics(selectedAreaId || areaId, selectedPathId || 'learn-syntax')

  return (
    <section className="path-view placement-view" aria-label={t.placement.regionLabel}>
      <div className="path-container">
        {stage === 'intake' && (
          <div className="path-header placement-card">
            <h1 className="path-title">{t.placement.title}</h1>
            <p className="path-subtitle">{t.placement.subtitle}</p>

            <div className="placement-question">
              <h2 className="topic-title">{t.placement.qProgrammed}</h2>
              <div className="placement-choices">
                <button
                  type="button"
                  className="btn"
                  aria-pressed={hasProgrammed === true}
                  onClick={() => setHasProgrammed(true)}
                >
                  {t.placement.yes}
                </button>
                <button
                  type="button"
                  className="btn"
                  aria-pressed={hasProgrammed === false}
                  onClick={handleBeginnerChoice}
                >
                  {t.placement.no}
                </button>
              </div>
            </div>

            {hasProgrammed === true && (
              <>
                <div className="placement-question">
                  <h2 className="topic-title">{t.placement.qKnowsLanguage(areaName)}</h2>
                  <div className="placement-choices">
                    <button
                      type="button"
                      className="btn"
                      aria-pressed={knowsLanguage === 'no'}
                      onClick={() => setKnowsLanguage('no')}
                    >
                      {t.placement.knowsNo}
                    </button>
                    <button
                      type="button"
                      className="btn"
                      aria-pressed={knowsLanguage === 'some'}
                      onClick={() => setKnowsLanguage('some')}
                    >
                      {t.placement.knowsSome}
                    </button>
                    <button
                      type="button"
                      className="btn"
                      aria-pressed={knowsLanguage === 'well'}
                      onClick={() => setKnowsLanguage('well')}
                    >
                      {t.placement.knowsWell}
                    </button>
                  </div>
                </div>

                <div className="placement-actions">
                  <button type="button" className="btn btn-primary" onClick={startQuiz}>
                    {t.placement.startCheck}
                  </button>
                  <button type="button" className="btn" onClick={handleSkipManual}>
                    {t.placement.skipToManual}
                  </button>
                </div>
              </>
            )}

            <div className="placement-actions">
              <button type="button" className="link-btn" onClick={onCancel}>
                {t.actions.back}
              </button>
            </div>
          </div>
        )}

        {stage === 'quiz' && currentTask && (
          <div className="path-header placement-card">
            <div className="path-header-main">
              <div>
                <p className="path-subtitle">
                  {t.placement.stepCounter(taskIndex + 1, tasks.length)} ·{' '}
                  {t.placement.mistakesCounter(mistakes, MAX_PLACEMENT_ERRORS)}
                </p>
                <h1 className="path-title">
                  {currentTask.i18n[locale]?.title ?? currentTask.i18n.en!.title}
                </h1>
              </div>
            </div>

            <p className="placement-prompt">
              {renderInline(currentTask.i18n[locale]?.prompt ?? currentTask.i18n.en!.prompt)}
            </p>

            <div className="placement-editor-wrap">
              <div className="editor" ref={editorParent} />
            </div>

            {currentTask.kind === 'predict' ? (
              <form className="predict-form" onSubmit={handleCheckPredict}>
                <label htmlFor="placement-predict-input" className="section-label">
                  {t.predict.yourPredictionLabel}
                </label>
                <textarea
                  id="placement-predict-input"
                  className="predict-input"
                  rows={4}
                  value={predictGuess}
                  onChange={(event) => setPredictGuess(event.target.value)}
                  placeholder={t.predict.placeholder}
                  spellCheck={false}
                  disabled={taskChecked}
                />
                {!taskChecked && (
                  <button type="submit" className="btn btn-primary">
                    {t.placement.checkAnswer}
                  </button>
                )}
              </form>
            ) : (
              !taskChecked && (
                <div className="placement-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={checking}
                    onClick={handleCheckWrite}
                  >
                    {checking ? t.status.testing : t.placement.checkAnswer}
                  </button>
                </div>
              )
            )}

            {taskChecked && (
              <div className={taskPassed ? 'predict-feedback is-good' : 'predict-feedback is-mistake'}>
                <div className="predict-feedback-head">
                  <strong>{taskPassed ? t.placement.correctLabel : t.placement.incorrectLabel}</strong>
                </div>
                <div className="predict-actions">
                  <button type="button" className="btn btn-primary" onClick={handleAdvance}>
                    {mistakes >= MAX_PLACEMENT_ERRORS || taskIndex >= tasks.length - 1
                      ? t.placement.finishCheck
                      : t.placement.nextTask}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {stage === 'result' && (
          <div className="path-header placement-card">
            <h1 className="path-title">{t.placement.resultHeading}</h1>
            {!skipped && <p className="path-subtitle">{t.placement.scoreSummary(score, answered)}</p>}
            {stoppedEarly && <p className="exam-note">{t.placement.stoppedEarlyNote}</p>}
            {skipped && hasProgrammed === false && (
              <p className="exam-note">{t.placement.skippedBeginnerNote}</p>
            )}
            {skipped && hasProgrammed !== false && (
              <p className="exam-note">{t.placement.skippedManualNote}</p>
            )}
            <p className="placement-reason">{t.placement.reasons[recommendation.reasonKey](areaName)}</p>

            <div className="placement-selectors">
              <label className="placement-field">
                <span className="section-label">{t.placement.recommendedPathLabel}</span>
                <select
                  aria-label={t.placement.recommendedPathLabel}
                  value={selectedPathKey}
                  onChange={(event) => {
                    const nextKey = event.target.value
                    setSelectedPathKey(nextKey)
                    const [aId, pId] = nextKey.split('::')
                    const firstTopic = getPathTopics(aId!, pId!)[0]
                    if (firstTopic) setSelectedTopicFolder(firstTopic.folder)
                  }}
                >
                  {pathOptions.map((opt) => (
                    <option key={`${opt.areaId}::${opt.pathId}`} value={`${opt.areaId}::${opt.pathId}`}>
                      {opt.areaId !== areaId && opt.areaId !== 'intermediate'
                        ? `${resolveAreaName(opt.areaId, locale)} · ${t.path.titles[opt.pathId] ?? opt.pathId}`
                        : (t.path.titles[opt.areaId === 'intermediate' ? 'intermediate' : opt.pathId] ?? opt.pathId)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="placement-field">
                <span className="section-label">{t.placement.startingTopicLabel}</span>
                <select
                  aria-label={t.placement.startingTopicLabel}
                  value={selectedTopicFolder}
                  onChange={(event) => setSelectedTopicFolder(event.target.value)}
                >
                  {availableTopics.map((topic) => (
                    <option key={topic.id} value={topic.folder}>
                      {resolveTopicText(topic, locale).title}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="placement-actions">
              <button type="button" className="btn btn-primary" onClick={handleApply}>
                {t.placement.applyAndStart}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setHasProgrammed(null)
                  setStage('intake')
                }}
              >
                {t.placement.retake}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
