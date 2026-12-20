import type { ExerciseInput } from '../../shared/exercise'
import type { Messages } from '../../shared/i18n'

/** What the function gets (or the program reads): name, type and a value it could have. */
export function TaskInputs({ inputs, t }: { inputs: readonly ExerciseInput[] | undefined; t: Messages }) {
  if (!inputs || inputs.length === 0) return null
  return (
    <div className="task-examples" aria-label={t.task.inputsLabel}>
      <div className="section-label">{t.task.inputsLabel}</div>
      <ul className="example-list">
        {inputs.map((input) => (
          <li key={input.name} className="example-chip">
            <code>
              {input.name}: {input.type}
            </code>{' '}
            <span className="input-example-label">{t.task.inputExampleLabel}</span> <code>{input.example}</code>
          </li>
        ))}
      </ul>
    </div>
  )
}
