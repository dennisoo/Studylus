import { javascript } from '@codemirror/lang-javascript'
import { indentUnit } from '@codemirror/language'

// Standard 2-space indentation for JavaScript.
export const javascriptEditor = [javascript(), indentUnit.of('  ')]
