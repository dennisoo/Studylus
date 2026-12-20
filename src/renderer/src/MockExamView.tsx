import { Compartment, EditorState } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { type KeyboardEvent, useEffect, useReducer, useRef, useState } from 'react'
import { getArea, getAreaPuzzles, resolveCoachText } from '../../content/exercises'
import { getAreaTopics } from '../../content/topics'
import { getLanguage } from '../../languages/runtime'
import type { CoachFinding } from '../../shared/coach'
import { resolveExerciseText, type TestRunResult } from '../../shared/exercise'
import type { Locale, Messages } from '../../shared/i18n'
import {
  MOCK_EXAM_MINUTES,
  MOCK_EXAM_TASKS,
  type MockExamResult,
  type MockExamTask,
  mockExamPool,
  mockExamRank,
  mockExamXp,
  pickMockExam,
  POINTS_PER_TASK,
  taskPoints
} from '../../shared/mockExam'
import type { LearningProgress } from '../../shared/progress'
import type { Rank } from '../../shared/ranks'
import type { ResolvedTheme } from '../../shared/theme'
import { resolveItemPackages, resolveTopicText } from '../../shared/topic'
import { Icon, RankBadge } from './art'
import { CoachPane } from './CoachPane'
import { goToLine, showMarks } from './codeMarks'
import { CoursePage } from './Course'
import { createBaseEditorExtensions, modeEditorExtensions, readOnlyEditorExtensions } from './editorSetup'
import { createEditorTheme } from './editorTheme'
import { ModalDialog } from './ModalDialog'
import { RankAward } from './RankAward'
import { SampleCode, SolutionSwitch } from './SolutionSwitch'
import { TaskInputs } from './TaskInputs'
import { TaskPane } from './TaskPane'
import { TaskText } from './TaskText'

const DURATION_MS = MOCK_EXAM_MINUTES * 60_000

interface Graded {
  result: TestRunResult | undefined
  findings: CoachFinding[]
  points: number
}

interface Session {
  areaId: string
  tasks: MockExamTask[]
  timed: boolean
  startedAt: number
  codes: string[]
  /** The editor of each task with its undo history, made when the task is first opened. */
  states: (EditorState | undefined)[]
  /** Grows while the tasks are graded one after another. */
  graded?: Graded[]
  timeUp?: boolean
  timer?: ReturnType<typeof setTimeout>
  /** The rank and XP once every task is graded. */
  finished?: { rank: Rank; gained: number; xp: number }
}

// shortcut: the exam lives in memory, so it survives leaving the page but not closing the app. Save it in the progress if that matters.
let session: Session | undefined
let rerender: (() => void) | undefined
const themeSlot = new Compartment()
const readOnlySlot = new Compartment()

export const isMockExamRunning = (areaId: string): boolean => session?.areaId === areaId && !session.graded

/** Language courses have a mock exam; Intermediate, Advanced and Maths have no practice part for one yet. */
export function hasMockExam(areaId: string): boolean {
  const area = getArea(areaId)
  if (!area || area.kind === 'concepts' || area.section === 'maths' || areaId === 'advanced') return false
  return mockExamPool(getAreaTopics(areaId), area.language, area.mockExamSkip).length > 0
}

/** Grades each task on its own and in turn, also when the page is left in the meantime. */
async function handIn(current: Session, save: (result: MockExamResult) => number, timeUp = false) {
  if (current.graded) return
  clearTimeout(current.timer)
  current.graded = []
  current.timeUp = timeUp
  rerender?.()
  for (const [index, { topic, exercise }] of current.tasks.entries()) {
    const graded = await new Promise<Graded>((resolve) => {
      let result: TestRunResult | undefined
      let findings: CoachFinding[] = []
      getLanguage(exercise.language).runTests(
        current.codes[index]!,
        { ...exercise, packages: resolveItemPackages(topic, exercise) },
        {
          onResult: (next) => (result = next),
          onCoach: (next) => (findings = next),
          onEnd: () => resolve({ result, findings, points: taskPoints(result) })
        }
      )
    })
    current.graded.push(graded)
    rerender?.()
  }
  const points = current.graded.reduce((sum, { points: each }) => sum + each, 0)
  const maxPoints = current.tasks.length * POINTS_PER_TASK
  const gained = mockExamXp(points, current.timed)
  const xp = save({ areaId: current.areaId, finishedAt: new Date().toISOString(), points, maxPoints, timed: current.timed, xp: gained })
  current.finished = { rank: mockExamRank(points, maxPoints, current.timed), gained, xp }
  rerender?.()
}

const clock = (ms: number) => {
  const seconds = Math.max(0, Math.round(ms / 1000))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

interface MockExamViewProps {
  t: Messages
  locale: Locale
  theme: ResolvedTheme
  areaId: string
  progress: LearningProgress
  onSave(result: MockExamResult): number
}

export function MockExamView({ t, locale, theme, areaId, progress, onSave }: MockExamViewProps) {
  const [, update] = useReducer((n: number) => n + 1, 0)
  const [timed, setTimed] = useState(() => {
    // A graded exam is shown until the page is left, then the start page comes back.
    const previous = session?.timed ?? true
    if (session?.finished) session = undefined
    return previous
  })
  const current = session?.areaId === areaId ? session : undefined

  useEffect(() => {
    rerender = update
    return () => {
      rerender = undefined
    }
  }, [])

  function start() {
    const area = getArea(areaId)!
    const tasks = pickMockExam(
      mockExamPool(getAreaTopics(areaId), area.language, area.mockExamSkip),
      getAreaPuzzles(areaId).filter((puzzle) => puzzle.language === area.language)
    )
    if (session && !session.graded) clearTimeout(session.timer)
    const next: Session = {
      areaId,
      tasks,
      timed,
      startedAt: Date.now(),
      codes: tasks.map(({ exercise }) => exercise.starterCode),
      states: []
    }
    if (timed) next.timer = setTimeout(() => void handIn(next, onSave, true), DURATION_MS)
    session = next
    update()
  }

  if (!current) {
    const maxXp = MOCK_EXAM_TASKS * POINTS_PER_TASK
    const history = (progress.mockExams ?? []).filter((result) => result.areaId === areaId)
    const side = (
      <>
        <Icon name="exam" size={72} />
        <div>
          <h1>{t.mockExam.title}</h1>
          <p>{t.mockExam.intro(MOCK_EXAM_TASKS, MOCK_EXAM_MINUTES)}</p>
        </div>
        <button type="button" className="btn btn-primary btn-big" onClick={start} disabled={!getArea(areaId)}>
          {t.mockExam.start}
        </button>
        <div className="course-progress">
          <p>{t.mockExam.timerSetting}</p>
          <div className="segmented" role="group" aria-label={t.mockExam.timerSetting}>
            {[true, false].map((choice) => (
              <button key={String(choice)} type="button" className="seg-btn" aria-pressed={timed === choice} onClick={() => setTimed(choice)}>
                {choice ? t.mockExam.timerOn(MOCK_EXAM_MINUTES) : t.mockExam.timerOff}
              </button>
            ))}
          </div>
          <p>
            {timed && `${t.mockExam.timerNote} `}
            {t.mockExam.xpNote(mockExamXp(maxXp, timed))}
          </p>
        </div>
      </>
    )
    return (
      <CoursePage label={t.mockExam.title} side={side}>
        <section className="box course-group">
          <div className="course-group-head">
            <div>
              <h2>{t.mockExam.howHeading}</h2>
              <p>{t.mockExam.rules}</p>
            </div>
          </div>
        </section>
        {history.length > 0 && (
          <section className="box course-group">
            <div className="course-group-head">
              <h2>{t.mockExam.historyHeading}</h2>
            </div>
            <ul className="course-list">
              {history.map((result) => {
                const rank = mockExamRank(result.points, result.maxPoints, result.timed)
                return (
                  <li key={result.finishedAt} className="course-row">
                    <RankBadge rank={rank} size={40} label={t.ranks.label(rank)} />
                    <div className="course-row-text">
                      <h3 className="topic-title">{new Date(result.finishedAt).toLocaleString(locale)}</h3>
                      <p>{t.mockExam.historyItem(result.points, result.maxPoints, result.timed)}</p>
                    </div>
                    <span className="item-tag">{t.ranks.xpGained(result.xp)}</span>
                  </li>
                )
              })}
            </ul>
          </section>
        )}
      </CoursePage>
    )
  }

  return <ExamWorkspace key={current.startedAt} t={t} locale={locale} theme={theme} current={current} onSave={onSave} onNewExam={() => {
        session = undefined
        update()
      }} />
}

interface ExamWorkspaceProps {
  t: Messages
  locale: Locale
  theme: ResolvedTheme
  current: Session
  onSave(result: MockExamResult): number
  onNewExam(): void
}

function ExamWorkspace({ t, locale, theme, current, onSave, onNewExam }: ExamWorkspaceProps) {
  const [active, setActive] = useState(0)
  // The first task opens large, like a fresh exercise. Coming back, the code is shown.
  const [largeTask, setLargeTask] = useState(() => current.states.length === 0)
  const [confirming, setConfirming] = useState(false)
  const [showSample, setShowSample] = useState(false)
  const [now, setNow] = useState(Date.now())
  const editorParent = useRef<HTMLDivElement>(null)
  const editor = useRef<EditorView>(null)
  const activeRef = useRef(active)

  const { topic, exercise } = current.tasks[active]!
  const text = resolveExerciseText(exercise, locale)
  const graded = current.graded?.[active]
  const locked = Boolean(current.graded)
  const left = current.startedAt + DURATION_MS - now

  function stateFor(index: number): EditorState {
    const existing = current.states[index]
    if (existing) return existing
    const language = getLanguage(current.tasks[index]!.exercise.language)
    return EditorState.create({
      doc: current.codes[index],
      extensions: [
        createBaseEditorExtensions(t.editor.ariaLabel),
        language.editorExtensions,
        modeEditorExtensions('exam', language),
        readOnlySlot.of(readOnlyEditorExtensions(Boolean(current.graded))),
        themeSlot.of(createEditorTheme(theme)),
        EditorView.updateListener.of((change) => {
          if (change.docChanged) current.codes[index] = change.state.doc.toString()
        })
      ]
    })
  }

  // A state keeps the theme and lock of when it was last shown, so both are set again.
  function refresh(view: EditorView) {
    view.dispatch({
      effects: [
        themeSlot.reconfigure(createEditorTheme(theme)),
        readOnlySlot.reconfigure(readOnlyEditorExtensions(Boolean(current.graded)))
      ]
    })
  }

  useEffect(() => {
    document.documentElement.dataset.mode = 'exam'
    const view = new EditorView({ state: stateFor(activeRef.current), parent: editorParent.current! })
    editor.current = view
    refresh(view)
    return () => {
      current.states[activeRef.current] = view.state
      view.destroy()
      editor.current = null
      document.documentElement.dataset.mode = 'learn'
    }
  }, [])

  useEffect(() => {
    if (editor.current) refresh(editor.current)
  }, [theme, locked])

  useEffect(() => {
    if (editor.current) showMarks(editor.current, graded?.findings ?? [])
  }, [graded, active])

  useEffect(() => {
    if (locked) return
    // The timer of the session hands in on time. This one only moves the clock and catches a time that ran out while away.
    if (current.timed && Date.now() >= current.startedAt + DURATION_MS) void handIn(current, onSave, true)
    const tick = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(tick)
  }, [locked])

  function select(index: number) {
    const view = editor.current
    if (!view || index === activeRef.current) return
    current.states[activeRef.current] = view.state
    view.setState(stateFor(index))
    refresh(view)
    activeRef.current = index
    setActive(index)
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = current.tasks.length - 1
    const target =
      event.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
      : event.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : undefined
    if (target === undefined) return
    event.preventDefault()
    select(target)
    document.getElementById(`exam-tab-${target}`)?.focus()
  }

  const total = current.graded?.reduce((sum, { points }) => sum + points, 0) ?? 0
  const maxPoints = current.tasks.length * POINTS_PER_TASK
  const status = current.finished
    ? t.mockExam.points(total, maxPoints)
    : current.graded
      ? t.mockExam.grading(Math.min(current.graded.length + 1, current.tasks.length), current.tasks.length)
      : current.timed
        ? t.mockExam.timeLeft(clock(left))
        : t.mockExam.timeUsed(clock(now - current.startedAt))

  return (
    <div className="workspace">
      <TaskPane
        t={t}
        title={text.title}
        large={largeTask}
        onLargeChange={setLargeTask}
        focusCode={() => editor.current?.focus()}
        meta={
          <div className="exam-status-row">
            <span className="exam-badge">
              {topic
                ? resolveTopicText(topic, locale).title
                : `${t.puzzles.title} · ${t.puzzles.difficulties[exercise.difficulty ?? 'easy']}`}{' '}
              · {t.mockExam.taskTab(active + 1)}
            </span>
          </div>
        }
      >
        {current.finished && (
          <div className="mock-exam-result">
            {current.timeUp && <p className="exam-note">{t.mockExam.timeUp}</p>}
            <RankAward
              t={t}
              rank={current.finished.rank}
              gained={current.finished.gained}
              xp={current.finished.xp}
              note={`${t.mockExam.points(total, maxPoints)} · ${t.mockExam.rankNote(current.timed)}`}
            />
          </div>
        )}
        <TaskText markdown={text.taskMarkdown} />
        {exercise.constraints && <p className="exam-note">{t.cards.restrictionNotice}</p>}
        <TaskInputs inputs={exercise.inputs} t={t} />
        {exercise.examples.length > 0 && (
          <div className="task-examples" aria-label={t.task.examplesLabel}>
            <div className="section-label">{t.task.examplesLabel}</div>
            <ul className="example-list">
              {exercise.examples.map((example) => (
                <li key={example.expression} className="example-chip">
                  <code>
                    {example.expression} → {example.expected}
                  </code>
                </li>
              ))}
            </ul>
          </div>
        )}
      </TaskPane>

      <div className="work-column">
        <div className="action-bar">
          <div className="action-buttons">
            {!locked && (
              <button type="button" className="btn btn-primary btn-primary-action" onClick={() => setConfirming(true)}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.2 8.4 6.5 11.7 13 4.5" />
                </svg>
                {t.mockExam.submit}
              </button>
            )}
            {current.finished && (
              <button type="button" className="btn btn-primary" onClick={onNewExam}>
                {t.mockExam.newExam}
              </button>
            )}
            {graded && <SolutionSwitch t={t} showing={showSample} onChange={setShowSample} />}
          </div>
          <span className={current.timed && !locked && left < 5 * 60_000 ? 'status-text is-urgent' : 'status-text'} role={current.graded ? 'status' : 'timer'}>
            {status}
          </span>
        </div>

        <div className={graded ? 'editor-row has-coach' : 'editor-row'}>
          <div className="editor-col has-tabs">
            <div className="file-tabs" role="tablist" aria-label={t.mockExam.tasksLabel} onKeyDown={onTabKeyDown}>
              {current.tasks.map((task, index) => {
                const points = current.graded?.[index]?.points
                return (
                  <button
                    key={task.exercise.id}
                    type="button"
                    role="tab"
                    id={`exam-tab-${index}`}
                    className="bottom-tab file-tab"
                    aria-selected={index === active}
                    aria-controls="exam-panel"
                    tabIndex={index === active ? 0 : -1}
                    onClick={() => select(index)}
                  >
                    {t.mockExam.taskTab(index + 1)}
                    {points !== undefined && (
                      <span className={points === POINTS_PER_TASK ? 'tab-count is-pass' : 'tab-count is-fail'}>
                        {points}/{POINTS_PER_TASK}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
            <div
              className="editor"
              ref={editorParent}
              id="exam-panel"
              role="tabpanel"
              aria-labelledby={`exam-tab-${active}`}
              hidden={Boolean(graded) && showSample}
            />
            {graded && showSample && <SampleCode t={t} code={exercise.solutionCode} language={exercise.language} />}
          </div>
          {graded && (
            <>
              <CoachPane
                t={t}
                findings={graded.findings}
                result={graded.result}
                busy={false}
                outdated={false}
                textOf={(finding) => resolveCoachText(exercise, finding, locale)}
                onGoToLine={(line) => goToLine(editor.current!, line)}
              />
            </>
          )}
        </div>

        <div className="bottom-pane">
          {!graded ? (
            <div className="exam-locked">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
              </svg>
              <span>{current.graded ? status : t.bottom.examLockedNotice}</span>
            </div>
          ) : (
            <section className="test-results" aria-label={t.bottom.testsRegionLabel}>
              <div className="test-results-head">
                <span>
                  {graded.result && graded.result.cases.length > 0
                    ? t.bottom.testsSummary(graded.result.cases.filter((c) => c.passed).length, graded.result.cases.length)
                    : t.bottom.testsFailedHeader}
                </span>
                <span className={graded.result?.passed ? 'result-tag is-pass' : 'result-tag is-fail'}>
                  {t.mockExam.points(graded.points, POINTS_PER_TASK)}
                </span>
              </div>
              {graded.result?.error && (
                <div className="test-error" role="alert">
                  <span>{graded.result.error}</span>
                </div>
              )}
              <ul className="test-list">
                {graded.result?.cases.map((testCase) => (
                  <li key={testCase.name} className={testCase.passed ? 'test-item is-pass' : 'test-item is-fail'}>
                    <div className="test-item-head">
                      <span className="test-name">
                        <code>{testCase.name}</code>
                      </span>
                    </div>
                    {!testCase.passed && (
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
            </section>
          )}
        </div>
      </div>

      {confirming && (
        <ModalDialog title={t.mockExam.confirmTitle} closeLabel={t.ranks.close} onClose={() => setConfirming(false)}>
          <p>{t.mockExam.confirmText}</p>
          <div className="setup-actions">
            <button type="button" className="btn" onClick={() => setConfirming(false)}>
              {t.mockExam.keepWorking}
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setConfirming(false)
                void handIn(current, onSave)
              }}
            >
              {t.mockExam.submit}
            </button>
          </div>
        </ModalDialog>
      )}
    </div>
  )
}
