/**
 * Formulas in lesson and task texts are LaTeX: `$...$` inside a line, a ```math block on its own lines.
 * No space right after the opening or before the closing `$`, so prices like "$5 and $6" stay text.
 */
export const INLINE_MATH = /\$[^$\s](?:[^$\n]*[^$\s])?\$/

/**
 * The texts of a figure, split by how LessonFigure shows them: captions, notes and the labels of rows are
 * text with formulas, everything else (axes, lines, groups, cells, alt) is plain text inside the SVG or for screen readers.
 */
export function figureTexts(value: unknown, key = '', inRows = false): { shown: string[]; plain: string[] } {
  if (typeof value === 'string') {
    const shown = key === 'caption' || key === 'note' || (inRows && key === 'label')
    return shown ? { shown: [value], plain: [] } : { shown: [], plain: [value] }
  }
  const parts: { shown: string[]; plain: string[] }[] = Array.isArray(value)
    ? value.map((item) => figureTexts(item, key, inRows))
    : value && typeof value === 'object'
      ? Object.entries(value).map(([inner, item]) => figureTexts(item, inner, inRows || key === 'rows'))
      : []
  return { shown: parts.flatMap((part) => part.shown), plain: parts.flatMap((part) => part.plain) }
}

/** Every formula of a text, without the ones in code, so the content tests can check that each one renders. */
export function findMath(markdown: string): { tex: string; display: boolean }[] {
  const found: { tex: string; display: boolean }[] = []
  const rest = markdown.replace(/\r\n/g, '\n').replace(/```(\w*)\n([\s\S]*?)```/g, (_, fence: string, body: string) => {
    if (fence === 'math') found.push({ tex: body.trim(), display: true })
    if (fence === 'figure') return figureTexts(JSON.parse(body)).shown.join('\n')
    return ''
  })
  const outsideCode = rest.replace(/`[^`\n]+`/g, '')
  for (const match of outsideCode.matchAll(new RegExp(INLINE_MATH, 'g'))) {
    found.push({ tex: match[0].slice(1, -1), display: false })
  }
  return found
}
