import { type Diagnostic, linter } from '@codemirror/lint'
import { type Extension, RangeSet, type Range, StateEffect, StateField, type Text } from '@codemirror/state'
import { Decoration, type DecorationSet, EditorView, gutter, GutterMarker } from '@codemirror/view'
import type { ExtraFiles, LanguageRuntime, LintIssue } from '../../languages/runtime'
import type { CoachFinding, CoachMark } from '../../shared/coach'

export const MARK_CLASS: Record<CoachMark, string> = {
  '!!': 'is-brilliant',
  '!': 'is-good',
  '?!': 'is-inaccurate',
  '?': 'is-mistake',
  '??': 'is-blunder'
}
const BY_WEIGHT: CoachMark[] = ['!!', '!', '?!', '?', '??']

class CoachMarker extends GutterMarker {
  constructor(readonly mark: CoachMark) {
    super()
  }
  override eq(other: CoachMarker) {
    return other.mark === this.mark
  }
  override toDOM() {
    const element = document.createElement('span')
    element.className = `coach-mark ${MARK_CLASS[this.mark]}`
    element.textContent = this.mark
    return element
  }
}

interface Marks {
  coach: RangeSet<GutterMarker>
  step: DecorationSet
}

const NO_MARKS: Marks = { coach: RangeSet.empty, step: Decoration.none }
const setMarks = StateEffect.define<{ findings: CoachFinding[]; stepLine?: number }>()

function buildMarks(doc: Text, findings: CoachFinding[], stepLine: number | undefined): Marks {
  const startOf = (line: number) => doc.line(Math.min(Math.max(line, 1), doc.lines)).from
  const heaviest = new Map<number, CoachMark>()
  for (const { line, mark } of findings) {
    const from = startOf(line)
    const present = heaviest.get(from)
    if (!present || BY_WEIGHT.indexOf(mark) > BY_WEIGHT.indexOf(present)) heaviest.set(from, mark)
  }
  const markers: Range<GutterMarker>[] = [...heaviest].map(([from, mark]) => new CoachMarker(mark).range(from))
  return {
    coach: RangeSet.of(markers, true),
    step:
      stepLine === undefined
        ? Decoration.none
        : Decoration.set(Decoration.line({ class: 'cm-step-line' }).range(startOf(stepLine)))
  }
}

const marksField = StateField.define<Marks>({
  create: () => NO_MARKS,
  update(marks, transaction) {
    for (const effect of transaction.effects) {
      if (effect.is(setMarks)) return buildMarks(transaction.state.doc, effect.value.findings, effect.value.stepLine)
    }
    // Line numbers belong to the code that was checked.
    return transaction.docChanged ? NO_MARKS : marks
  },
  provide: (field) => EditorView.decorations.from(field, (marks) => marks.step)
})

/** The gutter is always there, so that the code does not move when marks appear. */
export const codeMarks: Extension = [
  marksField,
  gutter({ class: 'cm-coach-gutter', markers: (view) => view.state.field(marksField).coach })
]

export function showMarks(view: EditorView, findings: CoachFinding[], stepLine?: number) {
  const effects: StateEffect<unknown>[] = [setMarks.of({ findings, stepLine })]
  if (stepLine !== undefined) {
    effects.push(EditorView.scrollIntoView(view.state.doc.line(Math.min(stepLine, view.state.doc.lines)).from))
  }
  view.dispatch({ effects })
}

export function goToLine(view: EditorView, line: number) {
  const { from } = view.state.doc.line(Math.min(line, view.state.doc.lines))
  view.dispatch({ selection: { anchor: from }, scrollIntoView: true })
  view.focus()
}

/** Which file is being edited and what the others contain. null: do not lint (a read-only file). */
export type LintTarget = { name?: string; files?: ExtraFiles } | null

/** Errors and warnings while typing. */
export function lintExtension(language: LanguageRuntime, target: () => LintTarget = () => ({})): Extension {
  return linter(async (view) => {
    const current = target()
    if (!current) return []
    const { doc } = view.state
    const offset = ({ row, column }: LintIssue['from']) => {
      const line = doc.line(Math.min(row, doc.lines))
      return Math.min(line.from + column - 1, line.to)
    }
    const issues = await (current.name === undefined
      ? language.lint(doc.toString())
      : language.lint(doc.toString(), current.name, current.files))
    return issues.map(({ severity, message, from, to }): Diagnostic => {
      const start = offset(from)
      const line = doc.lineAt(start)
      const end = Math.min(Math.max(start, offset(to)), line.to)
      // "Something is missing here" has no width, so underline the character before it.
      return { severity, message, from: end > start ? start : Math.max(line.from, start - 1), to: end }
    })
  })
}
