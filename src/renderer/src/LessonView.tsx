import { Compartment } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { type SubmitEvent, useEffect, useRef, useState } from 'react'
import { getLanguage, type Run } from '../../languages/runtime'
import type { Locale, Messages } from '../../shared/i18n'
import { isItemUpdated, type LearningProgress } from '../../shared/progress'
import type { ResolvedTheme } from '../../shared/theme'
import {
  getContentVersion,
  type HelpLinkRef,
  type Lesson,
  resolveItemPackages,
  resolveLessonText,
  type Topic,
  type TopicPhase
} from '../../shared/topic'
import type { Trace } from '../../shared/trace'
import { Icon, topicIcon } from './art'
import { showMarks } from './codeMarks'
import { CoursePage } from './Course'
import { createBaseEditorExtensions, modeEditorExtensions } from './editorSetup'
import { createEditorTheme } from './editorTheme'
import { PhaseBar } from './PhaseBar'
import { MAX_PLOTS, Plots } from './Plots'
import { StepView } from './StepView'
import { renderInline, TaskText } from './TaskText'
import { UpdateNoticeBanner } from './UpdateNoticeBanner'

const MAX_OUTPUT_CHARS = 50_000

interface LessonViewProps {
  t: Messages
  locale: Locale
  theme: ResolvedTheme
  topic: Topic
  lesson: Lesson
  progress: LearningProgress
  onComplete(lessonId: string, contentVersion: number): void
  onAcknowledgeUpdate(itemId: string, contentVersion: number): void
  onDraftChange(lessonId: string, code: string): void
  onSelectPhase(phase: TopicPhase): void
  onNext(): void
  onOpenHelpLink?(link: HelpLinkRef): void
  returnLabel?: string
  onReturn?(): void
}

export function LessonView({
  t,
  locale,
  theme,
  topic,
  lesson,
  progress,
  onComplete,
  onAcknowledgeUpdate,
  onDraftChange,
  onSelectPhase,
  onNext,
  onOpenHelpLink,
  returnLabel,
  onReturn
}: LessonViewProps) {
  const language = getLanguage(lesson.language)
  const supportsTrace = Boolean(language.trace)
  const packages = resolveItemPackages(topic, lesson)
  const text = resolveLessonText(lesson, locale)
  const lessonVersion = getContentVersion(lesson)
  const isUpdated = isItemUpdated(lesson, progress, topic.id)
  const initialCode = progress.items[lesson.id]?.draft ?? lesson.demoCode
  const isCompleted = Boolean(progress.items[lesson.id]?.completed)

  const [stage, setStage] = useState<'read' | 'explore'>('read')
  const [code, setCode] = useState(initialCode)
  const [recording, setRecording] = useState<{ code: string; trace: Trace | null }>()
  const [stepIndex, setStepIndex] = useState(0)
  const [status, setStatus] = useState<'idle' | 'loadingPackages' | 'running' | 'recording' | 'input'>('idle')
  const [showOutput, setShowOutput] = useState(false)
  const [output, setOutput] = useState('')
  const [plots, setPlots] = useState<Uint8Array<ArrayBuffer>[]>([])

  const codeRef = useRef(code)
  codeRef.current = code
  const onDraftChangeRef = useRef(onDraftChange)
  onDraftChangeRef.current = onDraftChange
  const themeRef = useRef(theme)
  themeRef.current = theme

  const editorParent = useRef<HTMLDivElement>(null)
  const editor = useRef<EditorView | null>(null)
  const themeCompartment = useRef(new Compartment())
  const activeRun = useRef<Run | null>(null)
  const outputBuffer = useRef('')
  const outputFrame = useRef(0)
  const outputElement = useRef<HTMLPreElement>(null)
  const mounted = useRef(true)

  const trace = recording?.code === code ? recording.trace : undefined
  const steps = trace?.steps ?? []
  const hasTrace = Boolean(trace && steps.length > 0)
  const isLast = hasTrace && stepIndex === steps.length - 1
  const activeStep = steps[stepIndex]
  const stepLine = activeStep?.line
  const stepNote =
    activeStep === undefined
      ? undefined
      : code === lesson.demoCode
        ? activeStep.event === 'line'
          ? text.stepNotes[String(activeStep.line)]
          : undefined
        : t.lesson.editedCodeNotice

  function showOutputText(nextText: string) {
    outputBuffer.current = nextText.slice(-MAX_OUTPUT_CHARS)
    outputFrame.current ||= requestAnimationFrame(() => {
      outputFrame.current = 0
      if (mounted.current) setOutput(outputBuffer.current)
    })
  }

  function clearOutput() {
    showOutputText('')
    setPlots([])
  }

  function stopRun() {
    activeRun.current?.stop()
    activeRun.current = null
  }

  function recordCode(source: string) {
    if (!language.trace) return
    stopRun()
    setRecording(undefined)
    setStepIndex(0)
    setStatus('recording')
    activeRun.current = language.trace(
      source,
      '',
      null,
      {
        onLoadingPackages: () => {
          if (mounted.current) setStatus('loadingPackages')
        },
        onPackagesReady: () => {
          if (mounted.current) setStatus('recording')
        },
        onTrace: (nextTrace) => {
          activeRun.current = null
          if (!mounted.current) return
          setRecording({ code: source, trace: nextTrace })
          setStatus('idle')
        }
      },
      packages
    )
  }

  useEffect(() => {
    document.documentElement.dataset.mode = 'learn'
    if (stage !== 'explore') return

    mounted.current = true
    const currentCode = codeRef.current
    const view = new EditorView({
      doc: currentCode,
      parent: editorParent.current!,
      extensions: [
        createBaseEditorExtensions(t.editor.ariaLabel),
        language.editorExtensions,
        modeEditorExtensions('learn', language),
        themeCompartment.current.of(createEditorTheme(themeRef.current)),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const next = update.state.doc.toString()
            setCode(next)
            onDraftChangeRef.current(lesson.id, next)
          }
        })
      ]
    })
    editor.current = view
    if (language.trace) recordCode(currentCode)

    return () => {
      mounted.current = false
      if (outputFrame.current) {
        cancelAnimationFrame(outputFrame.current)
        outputFrame.current = 0
      }
      stopRun()
      view.destroy()
      editor.current = null
    }
  }, [stage, lesson.id])

  useEffect(() => {
    editor.current?.dispatch({
      effects: themeCompartment.current.reconfigure(createEditorTheme(theme))
    })
  }, [theme])

  useEffect(() => {
    const view = editor.current
    if (!view) return
    showMarks(view, [], stepLine)
  }, [stepLine, code, stage])

  useEffect(() => {
    const element = outputElement.current
    if (element) element.scrollTop = element.scrollHeight
  }, [output, status])

  function startProgramRun() {
    if (status !== 'idle') return
    const current = editor.current?.state.doc.toString() ?? code
    stopRun()
    clearOutput()
    setShowOutput(true)
    setStatus('running')
    activeRun.current = language.run(
      current,
      {
        onLoadingPackages: () => {
          if (mounted.current) setStatus('loadingPackages')
        },
        onPackagesReady: () => {
          if (mounted.current) setStatus('running')
        },
        onOutput: (chunk) => showOutputText(outputBuffer.current + chunk),
        onImage: (png) => {
          if (mounted.current) setPlots((prev) => [...prev, png].slice(-MAX_PLOTS))
        },
        onInputRequest: () => {
          if (mounted.current) setStatus('input')
        },
        onEnd: () => {
          activeRun.current = null
          if (mounted.current) setStatus('idle')
        }
      },
      packages
    )
  }

  function handleStop() {
    if (status === 'idle') return
    stopRun()
    if (status === 'running' || status === 'input') {
      showOutputText(`${outputBuffer.current}\n${t.bottom.stoppedMarker}\n`)
    }
    setStatus('idle')
  }

  function handleReset() {
    if (status !== 'idle') return
    const view = editor.current
    if (view) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: lesson.demoCode } })
    }
    setCode(lesson.demoCode)
    onDraftChange(lesson.id, lesson.demoCode)
    setShowOutput(false)
    clearOutput()
    recordCode(lesson.demoCode)
  }

  function submitInput(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const line = String(new FormData(event.currentTarget).get('line'))
    showOutputText(`${outputBuffer.current}${line}\n`)
    setStatus('running')
    activeRun.current?.sendInput(line)
  }

  function finishLesson() {
    onComplete(lesson.id, lessonVersion)
    onNext()
  }

  const lessonIndex = topic.understand.findIndex((item) => item.id === lesson.id)
  const hasNextLesson = lessonIndex !== -1 && lessonIndex < topic.understand.length - 1
  const completedButtonLabel = hasNextLesson ? t.lesson.nextLesson : t.lesson.continueToPredict
  const skipButtonLabel = hasNextLesson ? t.lesson.skipLesson : t.lesson.skipToPredict
  const helpLink =
    lesson.helpLink ?? (topic.helpLink && topic.helpLink.itemId !== lesson.id ? topic.helpLink : undefined)
  const helpLinkLabel = helpLink
    ? helpLink.kind === 'beginner'
      ? t.help.feelingStuckFullExplanation
      : t.help.openConceptLesson
    : undefined

  if (stage === 'read') {
    const side = (
      <>
        {returnLabel && onReturn && (
          <button type="button" className="link-btn lesson-back-link" onClick={onReturn}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10.5 3.5 6 8l4.5 4.5" />
            </svg>
            {t.actions.returnTo(returnLabel)}
          </button>
        )}
        <Icon name={topicIcon(topic)} size={72} />
        <h1>{text.title}</h1>
        {lesson.concept && <span className="concept-badge">{t.help.conceptBadge}</span>}
        <PhaseBar t={t} topic={topic} progress={progress} activePhase="understand" onSelectPhase={onSelectPhase} />
        {packages.length > 0 && (
          <div className="package-row" title={t.topicMap.packageOnDemandTitle}>
            {packages.map((pkg) => (
              <span key={pkg} className="package-badge">
                {pkg}
              </span>
            ))}
          </div>
        )}
        <button type="button" className="btn btn-primary btn-big" onClick={() => setStage('explore')}>
          {supportsTrace ? t.lesson.exploreSteps : t.lesson.tryCode}
        </button>
        {helpLink && helpLinkLabel && onOpenHelpLink && (
          <button type="button" className="link-btn help-link-btn" onClick={() => onOpenHelpLink(helpLink)}>
            {helpLinkLabel}
          </button>
        )}
      </>
    )
    return (
      <CoursePage label={t.task.regionLabel} side={side}>
        <article className="box lesson-read-card">
          <div>
            {isUpdated && (
              <UpdateNoticeBanner
                t={t}
                kind="lesson"
                version={lessonVersion}
                note={text.updatedNote}
                onMarkSeen={() => onAcknowledgeUpdate(lesson.id, lessonVersion)}
              />
            )}
            <TaskText markdown={text.markdown} />
          </div>
        </article>
      </CoursePage>
    )
  }

  return (
    <div className="workspace">
      <aside className="task-pane is-lesson-pane" aria-label={t.task.regionLabel}>
        <div className="task-pane-body">
          {returnLabel && onReturn && (
            <div className="return-banner">
              <button type="button" className="link-btn lesson-back-link" onClick={onReturn}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.5 3.5 6 8l4.5 4.5" />
                </svg>
                {t.actions.returnTo(returnLabel)}
              </button>
            </div>
          )}
          <div className="task-meta-slot">
            <PhaseBar t={t} topic={topic} progress={progress} activePhase="understand" onSelectPhase={onSelectPhase} />
          </div>

          <button
            type="button"
            className="link-btn lesson-back-link"
            onClick={() => {
              setStatus('idle')
              setStage('read')
            }}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10.5 3.5 6 8l4.5 4.5" />
            </svg>
            {t.lesson.backToReading}
          </button>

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
              kind="lesson"
              version={lessonVersion}
              note={text.updatedNote}
              onMarkSeen={() => onAcknowledgeUpdate(lesson.id, lessonVersion)}
            />
          )}

          {helpLink && helpLinkLabel && onOpenHelpLink && (
            <button type="button" className="link-btn help-link-btn" onClick={() => onOpenHelpLink(helpLink)}>
              {helpLinkLabel}
            </button>
          )}

          <section className="lesson-callout">
            <div className="section-label">{t.lesson.tryItYourself}</div>
            <p>{renderInline(text.tryPrompt)}</p>
          </section>

          <section className="lesson-term">
            <div className="section-label">{t.lesson.keyTerm}</div>
            <strong>{text.term}</strong>
            <p>{renderInline(text.termSummary)}</p>
            {text.simplified && (
              <p className="lesson-note">
                <strong>{t.lesson.simplifiedLabel}:</strong> {renderInline(text.simplified)}
              </p>
            )}
            {lesson.sources[0] ? (
              <p className="lesson-source">
                {t.lesson.sourceLabel}: <code>{lesson.sources[0]}</code> · {t.contentUpdate.versionLabel(lessonVersion)}
              </p>
            ) : (
              <p className="lesson-source">{t.contentUpdate.versionLabel(lessonVersion)}</p>
            )}
          </section>
        </div>

        {!isLast && (
          <div className="task-pane-footer">
            <button type="button" className="btn" onClick={finishLesson}>
              {isCompleted ? completedButtonLabel : skipButtonLabel}
            </button>
          </div>
        )}
      </aside>

      <div className={`work-column is-lesson${supportsTrace ? '' : ' no-steps'}`}>
        <div className="action-bar">
          <div className="action-buttons">
            {!supportsTrace ? (
              <button type="button" className="btn btn-primary" onClick={finishLesson}>
                {isCompleted ? completedButtonLabel : t.lesson.markAndContinue}
              </button>
            ) : hasTrace ? (
              <>
                <button
                  type="button"
                  className="btn"
                  disabled={stepIndex === 0 || status !== 'idle'}
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                >
                  {t.steps.back}
                </button>
                {!isLast ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-primary-action"
                    disabled={status !== 'idle'}
                    onClick={() => setStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                  >
                    {t.lesson.nextStep}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="btn"
                      disabled={status !== 'idle'}
                      onClick={() => setStepIndex(0)}
                    >
                      {t.lesson.restartSteps}
                    </button>
                    <button type="button" className="btn btn-primary" onClick={finishLesson}>
                      {isCompleted ? completedButtonLabel : t.lesson.markAndContinue}
                    </button>
                  </>
                )}
              </>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-primary-action"
                onClick={() => recordCode(editor.current?.state.doc.toString() ?? code)}
                disabled={status !== 'idle'}
              >
                {t.steps.show}
              </button>
            )}

            <span className="action-sep" aria-hidden="true" />

            <button
              type="button"
              className="btn"
              title={t.actions.runTooltip}
              onClick={startProgramRun}
              disabled={status !== 'idle'}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 3.2 12.5 8l-8 4.8V3.2Z" />
              </svg>
              {t.actions.run}
            </button>
            <button type="button" className="btn" onClick={handleStop} disabled={status === 'idle'}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="8" height="8" rx="1" />
              </svg>
              {t.actions.stop}
            </button>
            <button type="button" className="btn" onClick={handleReset} disabled={status !== 'idle'}>
              {t.actions.reset}
            </button>
          </div>
          <span className="status-text" role="status">
            {t.status[status]}
          </span>
        </div>

        {/* Without a recording the code and its output get the whole column. */}
        {supportsTrace && (
          <div className="lesson-diagram-pane">
            <StepView
              t={t}
              trace={trace}
              code={recording?.code ?? ''}
              index={stepIndex}
              busy={status === 'recording' || status === 'loadingPackages'}
              caseNames={[]}
              target={null}
              onTargetChange={() => {}}
              onRecord={() => recordCode(editor.current?.state.doc.toString() ?? code)}
              onIndexChange={setStepIndex}
              hideTargetSelector
              hideStepButtons
              emptyMessage={code !== lesson.demoCode ? t.lesson.editedPrompt : undefined}
              stepNote={stepNote}
            />
          </div>
        )}

        <div className={`lesson-code-row${showOutput ? ' has-output' : ''}${showOutput && plots.length > 0 ? ' has-plots' : ''}`}>
          <div className="editor" ref={editorParent} aria-label={t.lesson.codeRegionLabel} />
          {showOutput && (
            <section className="lesson-output" aria-label={t.lesson.outputRegionLabel}>
              <div className="lesson-output-head">
                <span className="section-label">{t.lesson.outputRegionLabel}</span>
                <button type="button" className="link-btn" onClick={() => setShowOutput(false)}>
                  {t.lesson.hideOutput}
                </button>
              </div>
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
          )}
        </div>
      </div>
    </div>
  )
}
