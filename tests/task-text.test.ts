import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import { TaskText } from '../src/renderer/src/TaskText'

// Code colours come from the language runtimes, which need the Web Workers of the app.
vi.mock('../src/renderer/src/CodeBlock', () => ({ CodeBlock: () => null }))

const html = (markdown: string) => renderToStaticMarkup(createElement(TaskText, { markdown }))

test('numbered lists keep their numbers, inner lists and wrapped lines', () => {
  expect(html('Do this:\n1. one\n   - inner\n2. two\n   goes on')).toBe(
    '<div class="task-markdown"><p>Do this:</p><ol start="1"><li>one<ul><li>inner</li></ul></li><li>two goes on</li></ol></div>'
  )
  expect(html('3. three')).toContain('<ol start="3">')
  expect(html('- a\n  1. first\n     continues\n  2. second')).toContain(
    '<ul><li>a<ol start="1"><li>first continues</li><li>second</li></ol></li></ul>'
  )
  expect(html('- a\n1. b')).toBe('<div class="task-markdown"><ul><li>a</li></ul><ol start="1"><li>b</li></ol></div>')
})

test('a table ends the preceding list even without blank lines', () => {
  const start = '- a\n| x |\n|---|\n| 1 |\n'
  const table = '<table><thead><tr><th>x</th></tr></thead><tbody><tr><td>1</td></tr></tbody></table>'
  expect(html(start + '- b')).toContain(`<ul><li>a</li></ul>${table}<ul><li>b</li></ul>`)
  expect(html(start + '  next')).toContain(`<ul><li>a</li></ul>${table}<p>  next</p>`)
})

test('tables keep placeholder rows and the last cell without a trailing pipe', () => {
  expect(html('| x | y\n|:---|---:|\n| - | - |\n| a | b')).toContain(
    '<thead><tr><th>x</th><th>y</th></tr></thead><tbody><tr><td>-</td><td>-</td></tr><tr><td>a</td><td>b</td></tr></tbody>'
  )
})

test('a table has a head and rows, and an empty first cell stays', () => {
  expect(html('| | x |\n|---|---|\n| a | `b` |\n\nEnd')).toBe(
    '<div class="task-markdown"><table><thead><tr><th></th><th>x</th></tr></thead><tbody><tr><td>a</td><td><code>b</code></td></tr></tbody></table><p>End</p></div>'
  )
})
