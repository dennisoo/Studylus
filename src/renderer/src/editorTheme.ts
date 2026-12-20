import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import type { Extension } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { tags as t } from '@lezer/highlight'
import type { ResolvedTheme } from '../../shared/theme'

export const werkbankHighlightStyle = HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.controlKeyword, t.definitionKeyword, t.moduleKeyword], color: 'var(--syn-keyword)', fontWeight: '600' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: 'var(--syn-function)', fontWeight: '600' },
  { tag: [t.definition(t.variableName), t.className, t.typeName], color: 'var(--syn-type)', fontWeight: '600' },
  { tag: [t.string, t.docString, t.character], color: 'var(--syn-string)' },
  { tag: [t.number, t.integer, t.float, t.bool, t.null, t.atom], color: 'var(--syn-number)' },
  { tag: [t.comment, t.lineComment, t.blockComment, t.docComment], color: 'var(--syn-comment)' },
  {
    tag: [
      t.operator,
      t.arithmeticOperator,
      t.logicOperator,
      t.compareOperator,
      t.updateOperator,
      t.definitionOperator
    ],
    color: 'var(--syn-operator)'
  },
  { tag: [t.variableName, t.self], color: 'var(--syn-variable)' },
  { tag: t.invalid, color: 'var(--syn-invalid)', textDecoration: 'underline wavy var(--syn-invalid)' }
])

export function createEditorTheme(resolved: ResolvedTheme): Extension {
  const editorTheme = EditorView.theme(
    {
      '&': {
        height: '100%',
        backgroundColor: 'var(--bg-editor)',
        color: 'var(--text)',
        fontFamily: 'var(--font-code)',
        fontSize: '14px',
        lineHeight: '1.65'
      },
      '&.cm-focused': {
        outline: 'var(--focus-width) solid var(--focus)',
        outlineOffset: '-2px'
      },
      '.cm-scroller': {
        fontFamily: 'var(--font-code)',
        fontVariantLigatures: 'none',
        fontFeatureSettings: '"liga" 0, "calt" 0'
      },
      '.cm-content': {
        padding: '10px 0',
        caretColor: 'var(--accent)'
      },
      '.cm-cursor, .cm-dropCursor': {
        borderLeftColor: 'var(--accent)',
        borderLeftWidth: '2px'
      },
      '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
        {
          backgroundColor: 'var(--bg-selection)'
        },
      '.cm-gutters': {
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text-muted)',
        borderRight: '1px solid var(--border-soft)',
        fontFamily: 'var(--font-code)',
        fontVariantNumeric: 'tabular-nums'
      },
      '.cm-lineNumbers .cm-gutterElement': {
        padding: '0 10px 0 12px',
        minWidth: '44px'
      },
      '.cm-coach-gutter': {
        width: '30px'
      },
      '.cm-coach-gutter .cm-gutterElement': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      // Transparent like the active line, so that the selection stays visible.
      '.cm-step-line': {
        backgroundColor: 'var(--bg-matching-bracket)',
        boxShadow: 'inset 3px 0 0 var(--accent)'
      },
      '.cm-activeLine': {
        backgroundColor: 'var(--bg-active-line)'
      },
      '.cm-activeLineGutter': {
        backgroundColor: 'var(--bg-active-line-gutter)',
        color: 'var(--text)'
      },
      '.cm-matchingBracket, .cm-nonmatchingBracket': {
        backgroundColor: 'var(--bg-matching-bracket)',
        outline: '1px solid var(--border-strong)'
      },
      '.cm-selectionMatch': {
        backgroundColor: 'var(--bg-matching-bracket)',
        borderRadius: '2px'
      },
      '.cm-tooltip': {
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        color: 'var(--text)',
        borderRadius: 'var(--radius)'
      },
      '.cm-tooltip-autocomplete ul li[aria-selected]': {
        backgroundColor: 'var(--accent-tint)',
        color: 'var(--text)'
      },
      // CodeMirror draws the underline as a data: image, which our content security policy blocks.
      '.cm-lintRange': {
        backgroundImage: 'none',
        textDecorationLine: 'underline',
        textDecorationStyle: 'wavy',
        textDecorationSkipInk: 'none'
      },
      '.cm-lintRange-error': {
        textDecorationColor: 'var(--coach-blunder)'
      },
      '.cm-lintRange-warning': {
        textDecorationColor: 'var(--coach-inaccurate)'
      },
      '.cm-diagnostic-error': {
        borderLeftColor: 'var(--coach-blunder)'
      },
      '.cm-diagnostic-warning': {
        borderLeftColor: 'var(--coach-inaccurate)'
      },
      '.cm-panels': {
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text)',
        borderColor: 'var(--border)'
      },
      '.cm-foldPlaceholder': {
        backgroundColor: 'var(--bg-app)',
        border: '1px solid var(--border)',
        color: 'var(--text-muted)'
      }
    },
    { dark: resolved === 'dark' }
  )

  return [editorTheme, syntaxHighlighting(werkbankHighlightStyle)]
}
