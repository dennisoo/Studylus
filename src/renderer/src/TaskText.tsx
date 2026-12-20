import katex from 'katex'
import 'katex/dist/katex.min.css'
import { Fragment, type ReactNode } from 'react'
import { parseFigure } from '../../shared/figure'
import { INLINE_MATH } from '../../shared/math'
import { CodeBlock } from './CodeBlock'
import { LessonFigure } from './LessonFigure'

/** A LaTeX formula. The texts are our own, and KaTeX escapes them; a broken formula is shown in red instead of failing. */
function Formula({ tex, display }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: false, output: 'htmlAndMathml' })
  return display ? (
    <div className="math-block" dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <span className="math" dangerouslySetInnerHTML={{ __html: html }} />
  )
}

const INLINE = new RegExp(`(\`[^\`]+\`|${INLINE_MATH.source}|\\*\\*[^*]+\\*\\*|\\*[^*\\s](?:[^*]*[^*\\s])?\\*)`, 'g')

export function renderInline(text: string): ReactNode[] {
  const parts = text.split(INLINE)
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return <code key={index}>{part.slice(1, -1)}</code>
    }
    if (INLINE_MATH.test(part) && part.startsWith('$') && part.endsWith('$')) {
      return <Formula key={index} tex={part.slice(1, -1)} />
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return <strong key={index}>{renderInline(part.slice(2, -2))}</strong>
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 3) {
      return <em key={index}>{renderInline(part.slice(1, -1))}</em>
    }
    return <Fragment key={index}>{part}</Fragment>
  })
}

/** Code fences by the name after the backticks. Others, such as ```text for output, stay plain. */
const FENCE_LANGUAGES: Record<string, string> = { python: 'python', js: 'javascript', javascript: 'javascript', lean: 'lean' }

/** `start` is the first number of a numbered list; without it the list has bullets. */
interface List {
  start?: number
  items: { text: string; sub?: List }[]
}

type Block =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; lines: string[] }
  | { kind: 'list'; list: List }
  | { kind: 'table'; rows: string[][] }
  | { kind: 'code'; code: string; language?: string }
  | { kind: 'figure'; code: string }
  | { kind: 'math'; tex: string }

function parseBlocks(markdown: string): Block[] {
  const blocks: Block[] = []
  let paragraph: string[] = []
  let list: List | null = null
  let table: string[][] = []
  let codeLines: string[] | null = null
  let fence = ''

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push({ kind: 'paragraph', lines: paragraph })
      paragraph = []
    }
  }
  const flushList = () => {
    if (list) blocks.push({ kind: 'list', list })
    list = null
  }
  const flushTable = () => {
    if (!table.length) return
    // Only the row immediately below the header can be a separator.
    if (table[1]?.every((cell) => /^:?-{3,}:?$/.test(cell))) table.splice(1, 1)
    blocks.push({ kind: 'table', rows: table })
    table = []
  }

  for (const rawLine of markdown.replace(/\r\n/g, '\n').split('\n')) {
    const trimmed = rawLine.trimEnd()
    if (codeLines !== null) {
      if (trimmed.startsWith('```')) {
        const code = codeLines.join('\n')
        blocks.push(
          fence === 'figure'
            ? { kind: 'figure', code }
            : fence === 'math'
              ? { kind: 'math', tex: code.trim() }
              : { kind: 'code', code, language: FENCE_LANGUAGES[fence] }
        )
        codeLines = null
      } else {
        codeLines.push(rawLine)
      }
      continue
    }

    // A pipe inside a cell also splits it. No current table needs a literal pipe.
    if (trimmed.startsWith('|')) {
      flushParagraph()
      flushList()
      const row = trimmed.slice(1).replace(/\|$/, '')
      table.push(row.split('|').map((cell) => cell.trim()))
      continue
    }
    flushTable()

    if (trimmed.startsWith('```')) {
      flushParagraph()
      flushList()
      codeLines = []
      fence = trimmed.slice(3)
      continue
    }

    if (trimmed.trim() === '') {
      flushParagraph()
      flushList()
      continue
    }

    if (trimmed.startsWith('## ')) {
      flushParagraph()
      flushList()
      blocks.push({ kind: 'heading', text: trimmed.slice(3).trim() })
      continue
    }

    const [, indent, number, text] = /^( *)(?:-|(\d+)\.) (.*)$/.exec(trimmed) ?? []
    const last = (list as List | null)?.items.at(-1)
    if (text !== undefined && (indent === '' || last)) {
      flushParagraph()
      const fresh: List = { start: number ? Number(number) : undefined, items: [] }
      if (indent && last) {
        last.sub ??= fresh
        last.sub.items.push({ text })
      } else {
        // A numbered list right after bullets, or the other way round, is a list of its own.
        if (!list || (list.start === undefined) !== (fresh.start === undefined)) {
          flushList()
          list = fresh
        }
        list.items.push({ text })
      }
      continue
    }
    if (last && rawLine.startsWith('  ')) {
      const item = last.sub?.items.at(-1) ?? last
      item.text += ` ${trimmed.trim()}`
      continue
    }

    flushList()
    paragraph.push(trimmed)
  }

  if (codeLines !== null) {
    blocks.push({ kind: 'code', code: codeLines.join('\n') })
  }
  flushParagraph()
  flushList()
  flushTable()
  return blocks
}

function TextList({ list }: { list: List }) {
  const items = list.items.map((item, index) => (
    <li key={index}>
      {renderInline(item.text)}
      {item.sub && <TextList list={item.sub} />}
    </li>
  ))
  return list.start === undefined ? <ul>{items}</ul> : <ol start={list.start}>{items}</ol>
}

export function TaskText({ markdown }: { markdown: string }) {
  const blocks = parseBlocks(markdown.trim())

  return (
    <div className="task-markdown">
      {blocks.map((block, index) => {
        if (block.kind === 'heading') {
          return (
            <h2 key={index} className="task-subheading">
              {renderInline(block.text)}
            </h2>
          )
        }
        if (block.kind === 'figure') {
          return <LessonFigure key={index} figure={parseFigure(block.code)} />
        }
        if (block.kind === 'math') {
          return <Formula key={index} tex={block.tex} display />
        }
        if (block.kind === 'code') {
          return <CodeBlock key={index} code={block.code} language={block.language} />
        }
        if (block.kind === 'list') {
          return <TextList key={index} list={block.list} />
        }
        if (block.kind === 'table') {
          const [head = [], ...body] = block.rows
          return (
            <table key={index}>
              <thead>
                <tr>
                  {head.map((cell, i) => (
                    <th key={i}>{renderInline(cell)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{renderInline(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
        return <p key={index}>{renderInline(block.lines.join(' '))}</p>
      })}
    </div>
  )
}
