import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from '@codemirror/autocomplete'
import { lintKeymap } from '@codemirror/lint'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { bracketMatching, indentOnInput } from '@codemirror/language'
import { highlightSelectionMatches, searchKeymap } from '@codemirror/search'
import { EditorState, type Extension } from '@codemirror/state'
import {
  drawSelection,
  dropCursor,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  highlightSpecialChars,
  keymap,
  lineNumbers
} from '@codemirror/view'
import type { LanguageRuntime } from '../../languages/runtime'
import type { EditorMode } from '../../shared/exercise'
import { codeMarks, lintExtension, type LintTarget } from './codeMarks'

export function createBaseEditorExtensions(ariaLabel: string): Extension {
  return [
    lineNumbers(),
    codeMarks,
    highlightActiveLineGutter(),
    highlightSpecialChars(),
    history(),
    drawSelection(),
    dropCursor(),
    EditorState.allowMultipleSelections.of(true),
    indentOnInput(),
    highlightActiveLine(),
    // Escape followed by Tab still leaves the editor.
    keymap.of([indentWithTab, ...defaultKeymap, ...historyKeymap]),
    EditorView.contentAttributes.of({ 'aria-label': ariaLabel })
  ]
}

export function modeEditorExtensions(mode: EditorMode, language: LanguageRuntime, lintTarget?: () => LintTarget): Extension {
  if (mode === 'exam') {
    // Keep completionState registered so pending CodeMirror timers cannot throw when switching modes.
    return [autocompletion({ activateOnTyping: false, override: [() => null] })]
  }
  return [
    bracketMatching(),
    closeBrackets(),
    autocompletion(),
    highlightSelectionMatches({ wholeWords: true }),
    lintExtension(language, lintTarget),
    keymap.of([...closeBracketsKeymap, ...completionKeymap, ...searchKeymap, ...lintKeymap])
  ]
}

export function readOnlyEditorExtensions(locked: boolean): Extension {
  // The tab stop lets focus() and the keyboard reach locked code, which editable(false) leaves unfocusable.
  return locked
    ? [EditorState.readOnly.of(true), EditorView.editable.of(false), EditorView.contentAttributes.of({ tabindex: '0' })]
    : []
}
