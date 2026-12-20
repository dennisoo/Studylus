import { useState } from 'react'
import { type CoachFinding, type CoachText, isProblem } from '../../shared/coach'
import type { TestRunResult } from '../../shared/exercise'
import type { Messages } from '../../shared/i18n'
import { MARK_CLASS } from './codeMarks'
import { renderInline } from './TaskText'

interface CoachPaneProps {
  onYourCode?(): void
  t: Messages
  /** undefined: the code has not been checked yet. */
  findings: CoachFinding[] | undefined
  result: TestRunResult | undefined
  busy: boolean
  /** The code was edited after the check. */
  outdated: boolean
  textOf(finding: CoachFinding): CoachText
  /** file: missing means the main file. */
  onGoToLine(line: number, file?: string): void
  /** Set for an exercise with several files: findings then say which file they belong to. */
  mainFile?: string
  onShowSteps?(caseName: string): void
  onHint?(): void
}

export function CoachPane({ t, onYourCode, findings, result, busy, outdated, textOf, onGoToLine, mainFile, onShowSteps, onHint }: CoachPaneProps) {
  const failedCase = result?.cases.find((testCase) => !testCase.passed)?.name
  const unexplained = findings && !result?.passed && !findings.some(isProblem)

  const stepsButton = (caseName: string) =>
    onShowSteps ? (
      <button type="button" className="btn btn-small" disabled={busy || outdated} onClick={() => onShowSteps(caseName)}>
        {t.steps.show}
      </button>
    ) : null

  return (
    <aside className="coach-pane" aria-label={t.coach.title}>
      <h2 className="section-label">{t.coach.title}</h2>
      {onYourCode && <button type="button" className="btn btn-small" onClick={onYourCode}>View your code</button>}
      {!findings && <p className="coach-note">{busy && result ? t.coach.reviewing : t.coach.empty}</p>}
      {findings && outdated && <p className="coach-note">{t.coach.outdated}</p>}

      {unexplained && (
        <div className="coach-card">
          <p>{failedCase !== undefined && onShowSteps ? t.coach.unknownCauseWithTest : t.coach.unknownCause}</p>
          {failedCase !== undefined && (
            <>
              <code className="coach-case">{failedCase}</code>
              {stepsButton(failedCase)}
            </>
          )}
        </div>
      )}
      {findings?.length === 0 && result?.passed && <p className="coach-note">{t.coach.nothingToAdd}</p>}

      {findings?.map((finding, index) => (
        <FindingCard
          key={`${finding.rule}-${finding.line}-${index}`}
          t={t}
          finding={finding}
          text={textOf(finding)}
          mainFile={mainFile}
          onHint={onHint}
          onGoToLine={outdated ? undefined : () => onGoToLine(finding.line, finding.file)}
        >
          {finding.case && (
            <>
              <code className="coach-case">{finding.case}</code>
              {stepsButton(finding.case)}
            </>
          )}
        </FindingCard>
      ))}
    </aside>
  )
}

interface FindingCardProps {
  t: Messages
  finding: CoachFinding
  text: CoachText
  onGoToLine?: () => void
  mainFile?: string
  onHint?: () => void
  children: React.ReactNode
}

// The findings of an exercise survive switching to another one, and so do the hints already paid for.
const openedHints = new WeakMap<CoachFinding, number>()

function FindingCard({ t, finding, text, onGoToLine, mainFile, onHint, children }: FindingCardProps) {
  const [shownHints, setShownHints] = useState(() => openedHints.get(finding) ?? 0)

  return (
    <article className={`coach-card ${MARK_CLASS[finding.mark]}`}>
      <div className="coach-card-head">
        <span className={`coach-mark ${MARK_CLASS[finding.mark]}`}>{finding.mark}</span>
        <strong>{t.coach.marks[finding.mark]}</strong>
        <button type="button" className="link-btn" disabled={!onGoToLine} onClick={onGoToLine}>
          {mainFile === undefined ? t.coach.line(finding.line) : t.coach.lineInFile(finding.line, finding.file ?? mainFile)}
        </button>
      </div>
      <p>{renderInline(text.what)}</p>
      <p className="coach-why">{renderInline(text.why)}</p>
      {children}
      {shownHints > 0 && (
        <ol className="coach-hints" aria-live="polite">
          {text.hints.slice(0, shownHints).map((hint) => (
            <li key={hint}>{renderInline(hint)}</li>
          ))}
        </ol>
      )}
      {shownHints < text.hints.length && (
        <button type="button" className="btn btn-small" onClick={() => {
            openedHints.set(finding, shownHints + 1)
            setShownHints(shownHints + 1)
            onHint?.()
          }}>
          {t.coach.showHint(shownHints + 1, text.hints.length)}
        </button>
      )}
    </article>
  )
}
