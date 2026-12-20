import { type ReactNode, useEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import type { Messages } from '../../shared/i18n'

interface TaskPaneProps {
  t: Messages
  title: string
  /** The line above the title: phases or exam badge. */
  meta: ReactNode
  /** Large covers the editor, so the text can be read in peace. */
  large: boolean
  onLargeChange(large: boolean): void
  focusCode(): void
  navigation?: ReactNode
  children: ReactNode
}

/** The text of an exercise, beside the editor or large over the whole workspace. */
export function TaskPane({ t, title, meta, large, onLargeChange, focusCode, navigation, children }: TaskPaneProps) {
  const pane = useRef<HTMLElement>(null)

  useEffect(() => {
    pane.current!.scrollTop = 0
  }, [large, title])

  function goToCode() {
    // The hidden editor cannot take the focus, so show it first.
    flushSync(() => onLargeChange(false))
    focusCode()
  }

  const toggleLabel = large ? t.task.showSmall : t.task.showLarge
  return (
    <aside ref={pane} className={large ? 'task-pane is-large' : 'task-pane'} aria-label={t.task.regionLabel}>
      <div className="task-meta-slot">{meta}</div>
      <div className="task-title-row">
        <h1 className="task-title">{title}</h1>
        <button
          type="button"
          className="task-size-btn"
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={() => onLargeChange(!large)}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={large ? 'M13 7H9V3M9 7l4.5-4.5M3 9h4v4M7 9l-4.5 4.5' : 'M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9'} />
          </svg>
        </button>
      </div>
      {children}
      {large && (
        <div className="task-large-footer">
          <button type="button" className="btn btn-primary" onClick={goToCode}>
            {t.task.goToCode}
          </button>
        </div>
      )}
      {navigation}
    </aside>
  )
}
