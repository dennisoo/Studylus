import type { ReactNode } from 'react'
import type { Messages } from '../../shared/i18n'

/** The way one level up, at the start of a page. It scrolls away with the page. */
export function BackButton({ t, to, onClick }: { t: Messages; to: string; onClick(): void }) {
  return (
    <button type="button" className="btn btn-small page-back" aria-label={t.actions.returnTo(to)} onClick={onClick}>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.5 3.5 6 8l4.5 4.5" />
      </svg>
      {to}
    </button>
  )
}

interface CoursePageProps {
  label: string
  /** The BackButton. A step has its way back in the toolbar instead. */
  back?: ReactNode
  /** What this page is about and its one main button. */
  side: ReactNode
  children: ReactNode
}

/** The frame of every page between the library and a step: the box on the left stays, the list scrolls. */
export function CoursePage({ label, back, side, children }: CoursePageProps) {
  return (
    <section className="course" aria-label={label}>
      <div className="course-grid">
        {back}
        <header className="box course-side">{side}</header>
        <div className="course-main">{children}</div>
      </div>
    </section>
  )
}

export function CourseMeter({ label, done, total }: { label: string; done: number; total: number }) {
  return (
    <div className="meter" role="progressbar" aria-label={label} aria-valuenow={done} aria-valuemin={0} aria-valuemax={total}>
      <span style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }} />
    </div>
  )
}

interface CourseRowProps {
  icon?: ReactNode
  title: string
  summary?: string
  isCurrent?: boolean
  topicId?: string
  onOpen(): void
  /** Shown at the end of the row. */
  children?: ReactNode
}

/** One line of a list. The whole line opens it. */
export function CourseRow({ icon, title, summary, isCurrent, topicId, onOpen, children }: CourseRowProps) {
  return (
    <li className={isCurrent ? 'course-row is-current' : 'course-row'} data-topic-id={topicId}>
      {icon}
      <div className="course-row-text">
        <h3 className="topic-title">
          <button type="button" className="topic-title-btn" aria-current={isCurrent ? 'step' : undefined} onClick={onOpen}>
            {title}
          </button>
        </h3>
        {summary && <p>{summary}</p>}
      </div>
      {children}
    </li>
  )
}
