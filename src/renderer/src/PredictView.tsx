import { Compartment } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { getLanguage, type Run } from '../../languages/runtime'
import type { Locale, Messages } from '../../shared/i18n'
import { isItemUpdated, type LearningProgress } from '../../shared/progress'
import type { ResolvedTheme } from '../../shared/theme'
import {
  getContentVersion,
  type HelpLinkRef,
  type PredictTask,
  resolveItemPackages,
  resolvePredictText,
  sameOutputText,
  type Topic,
  type TopicPhase
} from '../../shared/topic'
import type { Trace } from '../../shared/trace'
import { showMarks } from './codeMarks'
import { createBaseEditorExtensions, modeEditorExtensions, readOnlyEditorExtensions } from './editorSetup'
import { createEditorTheme } from './editorTheme'
import { PhaseBar } from './PhaseBar'
import { StepView } from './StepView'
import { renderInline, TaskText } from './TaskText'
import { UpdateNoticeBanner } from './UpdateNoticeBanner'

interface PredictViewProps {
  t: Messages
  locale: Locale
  theme: ResolvedTheme
  topic: Topic
  predict: PredictTask
  progress: LearningProgress
  nextSuggestionTitle?: string
  onComplete(predictId: string, contentVersion: number): void
  onAcknowledgeUpdate(itemId: string, contentVersion: number): void
  onSelectPhase(phase: TopicPhase): void
  onNext(): void
  onOpenHelpLink?(link: HelpLinkRef): void
}

export function PredictView({
  t,
  locale,
  theme,
  topic,
  predict,
  progress,
  nextSuggestionTitle,
  onComplete,
  onAcknowledgeUpdate,
  onSelectPhase,
  onNext,
  onOpenHelpLink
}: PredictViewProps) {
  const language = getLanguage(predict.language)
  const supportsTrace = Boolean(language.trace)
  const packages = resolveItemPackages(topic, predict)
  const text = resolvePredictText(predict, locale)
  const predictVersion = getContentVersion(predict)
  const isUpdated = isItemUpdated(predict, progress, topic.id)

  const [guess, setGuess] = useState('')
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [recording, setRecording] = useState<Trace | null | undefined>(undefined)
  const [stepIndex, setStepIndex] = useState(0)
  const [busy, setBusy] = useState(false)
  const [loadingPackages, setLoadingPackages] = useState(false)

  const editorParent = useRef<HTMLDivElement>(null)
  const editor = useRef<EditorView>(null)
  const themeCompartment = useRef(new Compartment())
  const activeRun = useRef<Run | null>(null)
  const mounted = useRef(true)

  const stepLine = checked ? recording?.steps[stepIndex]?.line : undefined

  function stopRun() {
    activeRun.current?.stop()
    activeRun.current = null
  }

  function recordSteps() {
    if (!language.trace) return
    stopRun()
    setRecording(undefined)
    setStepIndex(0)
    setBusy(true)
    setLoadingPackages(false)
    activeRun.current = language.trace(
      predict.code,
      '',
      null,
      {
        onLoadingPackages: () => {
          if (mounted.current) setLoadingPackages(true)
        },
        onPackagesReady: () => {
          if (mounted.current) setLoadingPackages(false)
        },
        onTrace: (nextTrace) => {
          activeRun.current = null
          if (!mounted.current) return
          setRecording(nextTrace)
          setLoadingPackages(false)
          setBusy(false)
        }
      },
      packages
    )
  }

  useEffect(() => {
    mounted.current = true
    document.documentElement.dataset.mode = 'learn'
    const view = new EditorView({
      doc: predict.code,
      parent: editorParent.current!,
      extensions: [
        createBaseEditorExtensions(t.editor.ariaLabel),
        language.editorExtensions,
        modeEditorExtensions('exam', language),
        readOnlyEditorExtensions(true),
        themeCompartment.current.of(createEditorTheme(theme))
      ]
    })
    editor.current = view

    return () => {
      mounted.current = false
      stopRun()
      view.destroy()
    }
  }, [predict.id])

  useEffect(() => {
    editor.current?.dispatch({
      effects: themeCompartment.current.reconfigure(createEditorTheme(theme))
    })
  }, [theme])

  useEffect(() => {
    const view = editor.current
    if (!view) return
    showMarks(view, [], stepLine)
  }, [stepLine])

  function handleCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const matches = sameOutputText(guess, predict.expectedOutput)
    setChecked(true)
    setIsCorrect(matches)
    if (matches) {
      onComplete(predict.id, predictVersion)
    }
    if (language.trace) recordSteps()
  }

  function handleTryAgain() {
    stopRun()
    setBusy(false)
    setLoadingPackages(false)
    setChecked(false)
    setIsCorrect(false)
    setRecording(undefined)
    setStepIndex(0)
  }

  return (
    <div className="workspace">
      <aside className="task-pane" aria-label={t.task.regionLabel}>
        <div className="task-meta-slot">
          <PhaseBar t={t} topic={topic} progress={progress} activePhase="predict" onSelectPhase={onSelectPhase} />
        </div>

        <h1 className="task-title">{text.title}</h1>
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
            version={predictVersion}
            note={text.updatedNote}
            onMarkSeen={() => onAcknowledgeUpdate(predict.id, predictVersion)}
          />
        )}
        <TaskText markdown={text.promptMarkdown} />
        {(predict.helpLink ?? topic.helpLink) && onOpenHelpLink && (
          <button
            type="button"
            className="link-btn help-link-btn"
            onClick={() => onOpenHelpLink((predict.helpLink ?? topic.helpLink)!)}
          >
            {(predict.helpLink ?? topic.helpLink)!.kind === 'beginner'
              ? t.help.feelingStuckFullExplanation
              : t.help.openConceptLesson}
          </button>
        )}

        <form className="predict-form" onSubmit={handleCheck}>
          <label htmlFor="predict-input" className="section-label">
            {t.predict.yourPredictionLabel}
          </label>
          <textarea
            id="predict-input"
            className="predict-input"
            rows={5}
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
            placeholder={t.predict.placeholder}
            spellCheck={false}
            disabled={checked}
          />
          {!checked && (
            <button type="submit" className="btn btn-primary">
              {t.predict.checkButton}
            </button>
          )}
        </form>

        {checked && (
          <div className={isCorrect ? 'predict-feedback is-good' : 'predict-feedback is-mistake'}>
            <div className="predict-feedback-head">
              <strong>{isCorrect ? t.predict.correctHeading : t.predict.incorrectHeading}</strong>
            </div>
            <div className="predict-compare">
              <div className="section-label">{t.predict.actualOutputLabel}</div>
              <pre className="test-output-block">{predict.expectedOutput.trimEnd()}</pre>
            </div>
            {!isCorrect && (
              <div className="predict-compare">
                <div className="section-label">{t.predict.yourPredictionLabel}</div>
                <pre className="test-output-block">{guess}</pre>
              </div>
            )}
            <p className="predict-explanation">{renderInline(text.explanation)}</p>
            {isCorrect && nextSuggestionTitle && (
              <p className="predict-next-hint">
                {t.suggestions.heading}: {nextSuggestionTitle}
              </p>
            )}
            <div className="predict-actions">
              {!isCorrect ? (
                <button type="button" className="btn" onClick={handleTryAgain}>
                  {t.predict.tryAgain}
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={onNext}>
                  {t.predict.continueButton}
                </button>
              )}
            </div>
          </div>
        )}
      </aside>

      <div className="work-column">
        <div className="action-bar">
          <div className="action-buttons">
            <span className="locked-pill">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
              </svg>
              {t.predict.readOnlyPill}
            </span>
            {checked && recording === null && (
              <button type="button" className="btn btn-small" disabled={busy} onClick={recordSteps}>
                {t.steps.show}
              </button>
            )}
          </div>
          <span className="status-text" role="status">
            {t.status[loadingPackages ? 'loadingPackages' : busy ? 'recording' : 'idle']}
          </span>
        </div>

        <div className="editor-row">
          <div className="editor" ref={editorParent} />
        </div>

        <div className="bottom-pane">
          {!checked ? (
            <div className="exam-locked">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
              </svg>
              <span>{t.predict.lockedNotice}</span>
            </div>
          ) : !supportsTrace ? (
            <p className="tests-empty">{t.steps.unavailable}</p>
          ) : (
            <StepView
              t={t}
              trace={recording}
              code={predict.code}
              index={stepIndex}
              busy={busy}
              caseNames={[]}
              target={null}
              onTargetChange={() => {}}
              onRecord={recordSteps}
              onIndexChange={setStepIndex}
              hideTargetSelector
            />
          )}
        </div>
      </div>
    </div>
  )
}
