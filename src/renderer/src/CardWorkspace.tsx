import { closeCompletion } from '@codemirror/autocomplete'
import { Compartment } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { type SubmitEvent, useEffect, useRef, useState } from 'react'
import { resolveCoachText } from '../../content/exercises'
import { getLanguage, type Run } from '../../languages/runtime'
import type { CoachFinding } from '../../shared/coach'
import { type EditorMode, type Exercise, resolveExerciseText, type TestRunResult } from '../../shared/exercise'
import type { Locale, Messages } from '../../shared/i18n'
import type { ResolvedTheme } from '../../shared/theme'
import { AGAIN_DELAY_MINUTES, type CardRating, gradeCardReview, type ReviewState, scheduleReview } from '../../shared/srs'
import { getContentVersion } from '../../shared/topic'
import type { Trace } from '../../shared/trace'
import { CoachPane } from './CoachPane'
import { goToLine, showMarks } from './codeMarks'
import { createBaseEditorExtensions, modeEditorExtensions, readOnlyEditorExtensions } from './editorSetup'
import { createEditorTheme } from './editorTheme'
import { SampleCode, SolutionSwitch } from './SolutionSwitch'
import { StepView } from './StepView'
import { TaskInputs } from './TaskInputs'
import { TaskPane } from './TaskPane'
import { TaskText } from './TaskText'
import { UpdateNoticeBanner } from './UpdateNoticeBanner'

const MAX_OUTPUT_CHARS = 50_000

interface CardWorkspaceProps {
  t: Messages
  locale: Locale
  theme: ResolvedTheme
  card: Exercise
  cardMode: EditorMode
  initialDraft?: string
  isUpdated: boolean
  reviewState: ReviewState | undefined
  position: { current: number; total: number }
  hasNextCard: boolean
  onRecordReview(
    cardId: string,
    rating: CardRating,
    mode: EditorMode,
    code: string,
    nowMs: number,
    contentVersion: number
  ): void
  onAcknowledgeUpdate(itemId: string, contentVersion: number): void
  onDraftChange(cardId: string, code: string): void
  onNextCard(): void
  onBackToDecks(): void
}

export function CardWorkspace({
  t,
  locale,
  theme,
  card,
  cardMode,
  initialDraft,
  isUpdated,
  reviewState,
  position,
  hasNextCard,
  onRecordReview,
  onAcknowledgeUpdate,
  onDraftChange,
  onNextCard,
  onBackToDecks
}: CardWorkspaceProps) {
  const language = getLanguage(card.language)
  const supportsTrace = Boolean(language.trace)
  const cardText = resolveExerciseText(card, locale)
  const cardVersion = getContentVersion(card)
  const initialCode = initialDraft ?? card.starterCode

  const [largeTask, setLargeTask] = useState(false)
  const [checked, setChecked] = useState(false)
  const [testResult, setTestResult] = useState<TestRunResult | undefined>(undefined)
  const [review, setReview] = useState<{ code: string; findings: CoachFinding[] } | undefined>(undefined)
  const [lastOutcome, setLastOutcome] = useState<{
    rating: CardRating
    nextReview: ReviewState
    mode: EditorMode
  } | null>(null)
  const [bottomTab, setBottomTab] = useState<'output' | 'tests' | 'steps'>('output')
  const [recording, setRecording] = useState<{ code: string; trace: Trace | null }>()
  const [stepIndex, setStepIndex] = useState(0)
  const [chosenTarget, setChosenTarget] = useState<string | null>()
  const [code, setCode] = useState(initialCode)
  const [hasRunOutput, setHasRunOutput] = useState(false)
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState<keyof typeof t.status>('idle')
  const [showSample, setShowSample] = useState(false)

  const isLocked = checked && cardMode === 'exam'
  const canUseConsole = cardMode === 'learn' || checked
  const reviewOutdated = review !== undefined && review.code !== code
  const trace = recording?.code === code ? recording.trace : undefined
  const stepLine = bottomTab === 'steps' ? trace?.steps[stepIndex]?.line : undefined
  const caseNames = [
    ...new Set([
      ...card.examples.map((example) => example.expression),
      ...(testResult?.cases.map((testCase) => testCase.name) ?? [])
    ])
  ]
  const target =
    chosenTarget === null || (chosenTarget !== undefined && caseNames.includes(chosenTarget))
      ? chosenTarget
      : (caseNames[0] ?? null)

  const editorParent = useRef<HTMLDivElement>(null)
  const editor = useRef<EditorView | null>(null)
  const themeCompartment = useRef(new Compartment())
  const modeCompartment = useRef(new Compartment())
  const readOnlyCompartment = useRef(new Compartment())
  const onDraftChangeRef = useRef(onDraftChange)
  onDraftChangeRef.current = onDraftChange
  const onRecordReviewRef = useRef(onRecordReview)
  onRecordReviewRef.current = onRecordReview
  const reviewStateRef = useRef(reviewState)
  reviewStateRef.current = reviewState
  const latestResultRef = useRef<TestRunResult | undefined>(undefined)

  const outputElement = useRef<HTMLPreElement>(null)
  const run = useRef<Run | null>(null)
  const outputBuffer = useRef('')
  const outputFrame = useRef(0)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    document.documentElement.dataset.mode = cardMode
    const view = new EditorView({
      doc: initialCode,
      parent: editorParent.current!,
      extensions: [
        createBaseEditorExtensions(t.editor.ariaLabel),
        language.editorExtensions,
        modeCompartment.current.of(modeEditorExtensions(cardMode, language)),
        readOnlyCompartment.current.of(readOnlyEditorExtensions(false)),
        themeCompartment.current.of(createEditorTheme(theme)),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const next = update.state.doc.toString()
            setCode(next)
            onDraftChangeRef.current(card.id, next)
          }
        })
      ]
    })
    editor.current = view
    return () => {
      mounted.current = false
      if (outputFrame.current) cancelAnimationFrame(outputFrame.current)
      run.current?.stop()
      run.current = null
      view.destroy()
      editor.current = null
      document.documentElement.dataset.mode = 'learn'
    }
  }, [card.id])

  useEffect(() => {
    editor.current?.dispatch({
      effects: themeCompartment.current.reconfigure(createEditorTheme(theme))
    })
  }, [theme])

  useEffect(() => {
    document.documentElement.dataset.mode = cardMode
    if (editor.current) {
      closeCompletion(editor.current)
      editor.current.dispatch({
        effects: modeCompartment.current.reconfigure(modeEditorExtensions(cardMode, language))
      })
    }
  }, [cardMode, language])

  useEffect(() => {
    editor.current?.dispatch({
      effects: readOnlyCompartment.current.reconfigure(readOnlyEditorExtensions(isLocked))
    })
  }, [isLocked])

  useEffect(() => {
    const view = editor.current
    if (!view) return
    const findings = review && !reviewOutdated && canUseConsole ? review.findings : []
    showMarks(view, findings, stepLine)
  }, [review, reviewOutdated, canUseConsole, stepLine, code])

  useEffect(() => {
    const element = outputElement.current
    if (element) element.scrollTop = element.scrollHeight
  }, [output, status, canUseConsole])

  function showOutput(text: string) {
    outputBuffer.current = text.slice(-MAX_OUTPUT_CHARS)
    outputFrame.current ||= requestAnimationFrame(() => {
      outputFrame.current = 0
      if (mounted.current) setOutput(outputBuffer.current)
    })
  }

  const appendOutput = (text: string) => showOutput(outputBuffer.current + text)

  function startRun() {
    if (!canUseConsole || status !== 'idle') return
    showOutput('')
    setHasRunOutput(false)
    setBottomTab('output')
    setStatus('running')
    run.current = language.run(editor.current!.state.doc.toString(), {
      onOutput: appendOutput,
      onInputRequest: () => {
        if (mounted.current) setStatus('input')
      },
      onEnd: () => {
        run.current = null
        if (!mounted.current) return
        setHasRunOutput(true)
        setStatus('idle')
      }
    })
  }

  function startCheck() {
    if (status !== 'idle') return
    const currentCode = editor.current!.state.doc.toString()
    latestResultRef.current = undefined
    setTestResult(undefined)
    setReview(undefined)
    setLastOutcome(null)
    setHasRunOutput(false)
    setBottomTab('tests')
    setStatus('testing')
    run.current = language.runTests(currentCode, card, {
      onResult: (result) => {
        if (!mounted.current) return
        latestResultRef.current = result
        setTestResult(result)
      },
      onCoach: (findings) => {
        if (!mounted.current) return
        const result = latestResultRef.current ?? { passed: false, cases: [] }
        const rating = gradeCardReview(result, findings)
        const nowMs = Date.now()
        const scheduled = scheduleReview(reviewStateRef.current, rating, cardMode, nowMs)
        onRecordReviewRef.current(card.id, rating, cardMode, currentCode, nowMs, cardVersion)
        setReview({ code: currentCode, findings })
        setLastOutcome({ rating, nextReview: scheduled, mode: cardMode })
        setChecked(true)
      },
      onEnd: () => {
        run.current = null
        if (mounted.current) setStatus('idle')
      }
    })
  }

  function startRecording(nextTarget: string | null) {
    if (!canUseConsole || status !== 'idle' || !language.trace) return
    const currentCode = editor.current!.state.doc.toString()
    setChosenTarget(nextTarget)
    setRecording(undefined)
    setStepIndex(0)
    setBottomTab('steps')
    setStatus('recording')
    run.current = language.trace(currentCode, card.testsCode, nextTarget, {
      onTrace: (nextTrace) => {
        run.current = null
        if (!mounted.current) return
        setRecording({ code: currentCode, trace: nextTrace })
        setStatus('idle')
      }
    })
  }

  function handleTryAgain() {
    if (status !== 'idle') return
    setChecked(false)
    setShowSample(false)
    setLastOutcome(null)
    setReview(undefined)
    setTestResult(undefined)
    setRecording(undefined)
    setStepIndex(0)
    setChosenTarget(undefined)
    setBottomTab('output')
  }

  function handleReset() {
    if (status !== 'idle' || isLocked) return
    const view = editor.current
    if (view) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: card.starterCode } })
    }
    setCode(card.starterCode)
    onDraftChange(card.id, card.starterCode)
    setTestResult(undefined)
    setReview(undefined)
    setLastOutcome(null)
    setChecked(false)
    setRecording(undefined)
    setStepIndex(0)
    setChosenTarget(undefined)
    setHasRunOutput(false)
    showOutput('')
  }

  function stop() {
    if (status === 'idle') return
    run.current?.stop()
    run.current = null
    setHasRunOutput(false)
    if (status === 'testing') {
      setTestResult((prev) => prev ?? { passed: false, cases: [], error: t.bottom.testStoppedError })
    } else if (status !== 'recording') {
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
  const ratingClass =
    lastOutcome?.rating === 'solid'
      ? 'is-good'
      : lastOutcome?.rating === 'works-but'
        ? 'is-inaccurate'
        : 'is-mistake'
  const ratingLabel =
    lastOutcome?.rating === 'solid'
      ? t.cards.ratingSolid
      : lastOutcome?.rating === 'works-but'
        ? t.cards.ratingWorksBut
        : t.cards.ratingAgain

  const editorRowClass = canUseConsole ? 'editor-row has-coach' : 'editor-row'
  const sampleShown = checked && showSample

  return (
    <div className="workspace">
      <TaskPane
        t={t}
        title={cardText.title}
        large={largeTask}
        onLargeChange={setLargeTask}
        focusCode={() => editor.current?.focus()}
        meta={
          <div className="exam-status-row">
            <span className="exam-badge">
              {cardText.topic} · {t.cards.sessionCounter(position.current, position.total)}
            </span>
          </div>
        }
      >
        {isUpdated && (
          <UpdateNoticeBanner
            t={t}
            kind="item"
            version={cardVersion}
            note={cardText.updatedNote}
            onMarkSeen={() => onAcknowledgeUpdate(card.id, cardVersion)}
          />
        )}
        <TaskText markdown={cardText.taskMarkdown} />

        {card.constraints && (
          <p className="exam-note">{t.cards.restrictionNotice}</p>
        )}

        <TaskInputs inputs={card.inputs} t={t} />

        {card.examples.length > 0 && (
          <div className="task-examples" aria-label={t.task.examplesLabel}>
            <div className="section-label">{t.task.examplesLabel}</div>
            <ul className="example-list">
              {card.examples.map((example) => (
                <li key={example.expression} className="example-chip">
                  <code>
                    {example.expression} → {example.expected}
                  </code>
                </li>
              ))}
            </ul>
          </div>
        )}

        {lastOutcome && (
          <div className={`card-review-banner ${ratingClass}`} role="status">
            <div className="card-review-head">
              <strong>{ratingLabel}</strong>
            </div>
            <p>
              {lastOutcome.rating === 'again'
                ? t.cards.nextReviewMinutes(AGAIN_DELAY_MINUTES)
                : t.cards.nextReviewDays(lastOutcome.nextReview.intervalDays)}
            </p>
            {lastOutcome.mode === 'learn' && lastOutcome.rating !== 'again' && (
              <p className="card-review-sub">{t.cards.learnIntervalNote}</p>
            )}
            <div className="card-review-actions">
              <button type="button" className="btn btn-small" onClick={handleTryAgain}>
                {t.cards.tryAgain}
              </button>
              {hasNextCard ? (
                <button type="button" className="btn btn-primary btn-small" onClick={onNextCard}>
                  {t.cards.nextCard}
                </button>
              ) : (
                <button type="button" className="btn btn-primary btn-small" onClick={onBackToDecks}>
                  {t.cards.backToDecks}
                </button>
              )}
            </div>
          </div>
        )}
      </TaskPane>

      <div className="work-column">
        <div className="action-bar">
          <div className="action-buttons">
            {!isLocked && (
              <button
                type="button"
                className="btn btn-primary btn-primary-action"
                onClick={startCheck}
                disabled={status !== 'idle'}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.2 8.4 6.5 11.7 13 4.5" />
                </svg>
                {t.actions.check}
              </button>
            )}
            {isLocked && (
              <span className="locked-pill">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                  <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                </svg>
                {t.task.codeLocked}
              </span>
            )}
            {canUseConsole && (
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
            )}
            <button type="button" className="btn" onClick={stop} disabled={status === 'idle'}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="8" height="8" rx="1" />
              </svg>
              {t.actions.stop}
            </button>
            {cardMode === 'learn' && !isLocked && (
              <button type="button" className="btn" onClick={handleReset} disabled={status !== 'idle'}>
                {t.actions.reset}
              </button>
            )}
            {checked && <SolutionSwitch t={t} showing={showSample} onChange={setShowSample} />}
          </div>

          <span className="status-text" role="status">
            {t.status[status]}
          </span>
        </div>

        <div className={editorRowClass}>
          <div className="editor-col">
            <div className="editor" ref={editorParent} hidden={sampleShown} />
            {sampleShown && <SampleCode t={t} code={card.solutionCode} language={card.language} />}
          </div>
          {canUseConsole && (
            <CoachPane
              t={t}
              findings={review?.findings}
              result={testResult}
              busy={status !== 'idle'}
              outdated={reviewOutdated}
              textOf={(finding) => resolveCoachText(card, finding, locale)}
              onGoToLine={(line) => goToLine(editor.current!, line)}
              onShowSteps={supportsTrace ? startRecording : undefined}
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
                  id="card-tab-tests"
                  className="bottom-tab"
                  aria-selected={bottomTab === 'tests'}
                  aria-controls="card-panel-tests"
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
                  id="card-tab-output"
                  className="bottom-tab"
                  aria-selected={bottomTab === 'output'}
                  aria-controls="card-panel-output"
                  onClick={() => setBottomTab('output')}
                >
                  {t.bottom.outputTab}
                </button>
                {supportsTrace && (
                  <button
                    type="button"
                    role="tab"
                    id="card-tab-steps"
                    className="bottom-tab"
                    aria-selected={bottomTab === 'steps'}
                    aria-controls="card-panel-steps"
                    onClick={() => setBottomTab('steps')}
                  >
                    {t.bottom.stepsTab}
                  </button>
                )}
              </div>

              <section
                id="card-panel-tests"
                role="tabpanel"
                aria-labelledby="card-tab-tests"
                className="test-results"
                aria-label={t.bottom.testsRegionLabel}
                hidden={bottomTab !== 'tests'}
              >
                {!testResult ? (
                  <p className="tests-empty">
                    {status === 'testing' ? t.bottom.testsRunning : t.bottom.testsEmptyAfter}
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
                              <span className="test-name">
                                <code>{testCase.name}</code>
                              </span>
                            </div>
                            {(testCase.actual !== undefined || testCase.expected !== undefined || testCase.error) && (
                              <div className="test-values">
                                {testCase.actual !== undefined && (
                                  <span className="test-detail">
                                    {t.bottom.yourResultLabel}: <code>{testCase.actual}</code>
                                  </span>
                                )}
                                {testCase.expected !== undefined && (
                                  <span className="test-detail">
                                    {t.bottom.expectedLabel}: <code>{testCase.expected}</code>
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
                  id="card-panel-steps"
                  role="tabpanel"
                  aria-labelledby="card-tab-steps"
                  className="steps-panel"
                  hidden={bottomTab !== 'steps'}
                >
                  <StepView
                    t={t}
                    trace={trace}
                    code={recording?.code ?? ''}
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

              <section
                id="card-panel-output"
                role="tabpanel"
                aria-labelledby="card-tab-output"
                className="output"
                aria-label={t.bottom.outputRegionLabel}
                hidden={bottomTab !== 'output'}
              >
                {hasRunOutput && status === 'idle' && output === '' && outputBuffer.current === '' && (
                  <p className="output-hint">
                    {t.bottom.noOutputExamBefore}
                    <strong>{t.bottom.noOutputExamTab}</strong>
                    {t.bottom.noOutputExamAfter}
                  </p>
                )}
                <pre ref={outputElement} tabIndex={0}>
                  {output}
                </pre>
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
