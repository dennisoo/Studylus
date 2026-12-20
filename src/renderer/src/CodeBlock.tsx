import { language as editorLanguage } from '@codemirror/language'
import { EditorState } from '@codemirror/state'
import { highlightCode, tagHighlighter } from '@lezer/highlight'
import { type CSSProperties, memo, type ReactNode } from 'react'
import { getLanguage } from '../../languages/runtime'
import { werkbankHighlightStyle } from './editorTheme'

// The class of a token is the position of its rule, so the editor colors stay defined in one place.
const { specs } = werkbankHighlightStyle
const highlighter = tagHighlighter(specs.map((spec, index) => ({ tag: spec.tag, class: String(index) })))

function tokenStyle(classes: string): CSSProperties {
  const style: Record<string, unknown> = {}
  for (const index of classes.split(' ')) {
    const { tag: _tag, ...rule } = specs[Number(index)]!
    Object.assign(style, rule)
  }
  return style
}

function highlight(code: string, language: string): ReactNode[] {
  const parser = EditorState.create({ extensions: getLanguage(language).editorExtensions }).facet(editorLanguage)?.parser
  if (!parser) return [code]
  const nodes: ReactNode[] = []
  highlightCode(
    code,
    parser.parse(code),
    highlighter,
    (text, classes) =>
      nodes.push(
        classes ? (
          <span key={nodes.length} style={tokenStyle(classes)}>
            {text}
          </span>
        ) : (
          text
        )
      ),
    () => nodes.push('\n')
  )
  return nodes
}

/** Read-only code in the colors of the editor. Without a language, such as for program output, it stays plain. */
export const CodeBlock = memo(function CodeBlock({ code, language }: { code: string; language?: string }) {
  return (
    <pre className="task-code">
      <code>{language ? highlight(code, language) : code}</code>
    </pre>
  )
})
