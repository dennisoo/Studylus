import { python } from '@codemirror/lang-python'
import { indentUnit } from '@codemirror/language'

// PEP 8: four spaces per indentation level.
export const pythonEditor = [python(), indentUnit.of('    ')]
