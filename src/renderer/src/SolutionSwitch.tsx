import type { Messages } from '../../shared/i18n'
import { CodeBlock } from './CodeBlock'

/** Switches the code area between the learner's code and the sample solution. */
export function SolutionSwitch({ t, showing, onChange }: { t: Messages; showing: boolean; onChange(showing: boolean): void }) {
  return (
    <div className="segmented" role="group" aria-label={t.task.sampleSolutionLabel}>
      <button type="button" className="seg-btn" aria-pressed={!showing} onClick={() => onChange(false)}>
        {t.cards.yourCodeHeading}
      </button>
      <button type="button" className="seg-btn" aria-pressed={showing} onClick={() => onChange(true)}>
        {t.task.sampleSolutionLabel}
      </button>
    </div>
  )
}

/** The sample solution in the place of the editor, which stays hidden beside it. */
export function SampleCode({ t, code, language }: { t: Messages; code: string; language: string }) {
  return (
    <section className="sample-code" aria-label={t.task.sampleSolutionLabel}>
      <CodeBlock code={code.trimEnd()} language={language} />
    </section>
  )
}
