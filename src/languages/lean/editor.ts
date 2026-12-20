import { indentUnit, StreamLanguage, type StringStream } from '@codemirror/language'

const KEYWORDS = new Set(
  ('def theorem example abbrev structure inductive class instance where deriving with match fun let in if then else ' +
    'do return for namespace section end open import variable universe partial mutual termination_by decreasing_by ' +
    'by have show from at private protected noncomputable extends').split(' ')
)
const ATOMS = new Set(['true', 'false', 'none', 'some', 'sorry'])

interface State {
  /** Depth of nested block comments `/- -/`; Lean allows nesting. */
  comment: number
}

function blockComment(stream: StringStream, state: State): string {
  while (!stream.eol()) {
    if (stream.match('/-')) state.comment++
    else if (stream.match('-/')) {
      state.comment--
      if (state.comment === 0) break
    } else stream.next()
  }
  return 'comment'
}

const lean = StreamLanguage.define<State>({
  name: 'lean',
  startState: () => ({ comment: 0 }),
  token(stream, state) {
    if (state.comment > 0) return blockComment(stream, state)
    if (stream.eatSpace()) return null
    if (stream.match('--')) {
      stream.skipToEnd()
      return 'comment'
    }
    if (stream.match('/-')) {
      state.comment = 1
      return blockComment(stream, state)
    }
    if (stream.match(/^"(?:[^"\\]|\\.)*"?/)) return 'string'
    if (stream.match(/^'(?:[^'\\]|\\.)'/)) return 'string'
    if (stream.match(/^#[a-z_]+/)) return 'meta'
    if (stream.match(/^\d+(?:\.\d+)?/)) return 'number'
    if (stream.match(/^[A-Za-z_\u0370-\u03ff][\w'.!?\u0370-\u03ff\u2080-\u2089]*/)) {
      const word = stream.current()
      if (KEYWORDS.has(word)) return 'keyword'
      if (ATOMS.has(word)) return 'atom'
      return /^[A-Z]/.test(word) ? 'typeName' : 'variableName'
    }
    stream.next()
    return null
  },
  languageData: { commentTokens: { line: '--', block: { open: '/-', close: '-/' } } }
})

// Lean code is usually indented by 2 spaces.
export const leanEditor = [lean, indentUnit.of('  ')]
