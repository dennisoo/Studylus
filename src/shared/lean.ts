/** The Lean version all Lean content is written and checked for. */
export const LEAN_VERSION = '4.27.0'
export const LEAN_TOOLCHAIN = `leanprover/lean4:v${LEAN_VERSION}`

export const LEAN_CHANNELS = {
  run: 'lean:run',
  stop: 'lean:stop',
  status: 'lean:status',
  install: 'lean:install',
  cancelInstall: 'lean:cancel-install',
  installLog: 'lean:install-log'
} as const

/** One message of `lean --json`. Lines start at 1, columns at 0 and count code points. */
export interface LeanMessage {
  severity: 'information' | 'warning' | 'error'
  line: number
  column: number
  endLine: number
  endColumn: number
  text: string
  /** e.g. "lean.unknownIdentifier._namedError", often empty. */
  kind: string
  /** The file the message is about; missing = Main.lean. */
  file?: string
}

export interface LeanResult {
  messages: LeanMessage[]
  /** missing: Lean is not installed. error: Studylus could not start it. */
  status: 'done' | 'timeout' | 'stopped' | 'too-much-output' | 'missing' | 'error' | 'deep-recursion'
  error?: string
  /** With deep-recursion: the function that was called too often, if Lean names it. */
  deepIn?: string
}

/**
 * What Plausible reports when a property fails or could not be tested. Lean files it under errors and warnings,
 * but the code around it is fine: it is the result of a test.
 */
export const isPropertyReport = (message: LeanMessage) =>
  // With `quiet := true` there is no line of = signs.
  (message.severity === 'error' && /^(?:\s*=+\s*Found a counter-example!|Found a counter-example!$)/.test(message.text)) ||
  (message.severity === 'warning' && message.text.startsWith('Gave up after failing to generate'))

/** What is installed, and the commands that install the rest by hand. */
export interface LeanSetupStatus {
  elan: boolean
  toolchain: boolean
  commands: string[]
}

export interface LeanInstallResult {
  ok: boolean
  error?: string
}

/** The file the learner's main code is checked as. */
export const LEAN_MAIN_FILE = 'Main.lean'

/** The other files of an exercise by name; they live in the same folder as Main.lean. */
export type LeanFiles = Readonly<Record<string, string>>

export const LEAN_MAX_CHARS = 200_000
const MAX_FILES = 30
const FILE_NAME = /^[A-Za-z][A-Za-z0-9_]*\.[A-Za-z0-9]+$/
const LEAN_FILE_NAME = /^[A-Za-z][A-Za-z0-9_]*\.lean$/
// Windows device names (CON.txt, NUL.x, ...) are not ordinary files there.
const DEVICE_NAME = /^(?:con|prn|aux|nul|com[0-9]|lpt[0-9])$/i
// A learner's Init.lean would hide the real library on the search path.
const LIBRARY_MODULES = new Set(['init', 'std', 'lean', 'lake', 'plausible'])

/**
 * Checks what comes in over IPC: one file name and the other files. Returns a message for the learner, or null.
 * code and the files together are limited like a single file was before.
 */
export function leanFilesProblem(code: string, name: unknown, files: unknown): string | null {
  if (typeof name !== 'string' || !LEAN_FILE_NAME.test(name) || DEVICE_NAME.test(name.slice(0, -5))) return 'Invalid file name.'
  if (LIBRARY_MODULES.has(name.slice(0, -5).toLowerCase())) return `${name} has the name of a Lean library. Rename it.`
  if (files === undefined) return null
  if (typeof files !== 'object' || files === null || Array.isArray(files)) return 'Invalid files.'
  const entries = Object.entries(files)
  if (entries.length > MAX_FILES) return 'Too many files.'
  const seen = new Set([name.toLowerCase()])
  let size = code.length
  for (const [fileName, text] of entries) {
    if (!FILE_NAME.test(fileName) || DEVICE_NAME.test(fileName.split('.')[0]!)) return `Invalid file name: ${fileName}`
    if (typeof text !== 'string') return `Invalid file: ${fileName}`
    if (fileName !== name && seen.has(fileName.toLowerCase())) return `Two files are called ${fileName}.`
    seen.add(fileName.toLowerCase())
    if (LEAN_FILE_NAME.test(fileName) && LIBRARY_MODULES.has(fileName.slice(0, -5).toLowerCase())) {
      return `${fileName} has the name of a Lean library. Rename it.`
    }
    size += text.length
  }
  return size > LEAN_MAX_CHARS ? 'The code is too long.' : null
}

/** Removes comments before the first command, where `import` has to stand. Block comments nest in Lean. */
function skipHeaderTrivia(text: string): string {
  let rest = text.trimStart()
  for (;;) {
    if (rest.startsWith('--')) rest = rest.slice(rest.indexOf('\n') === -1 ? rest.length : rest.indexOf('\n')).trimStart()
    else if (rest.startsWith('/-')) {
      let depth = 0
      let i = 0
      while (i < rest.length) {
        if (rest.startsWith('/-', i)) {
          depth++
          i += 2
        } else if (rest.startsWith('-/', i)) {
          depth--
          i += 2
          if (depth === 0) break
        } else i++
      }
      rest = rest.slice(i).trimStart()
    } else return rest
  }
}

/** The modules a file imports, read from its header. Later `import` lines are an error in Lean itself. */
export function leanImports(code: string): string[] {
  const modules: string[] = []
  let rest = skipHeaderTrivia(code)
  for (;;) {
    const match = /^(?:module\b|prelude\b|(?:(?:public|meta)\s+)*import(?:\s+all)?\s+([A-Za-z_][\w.']*))/.exec(rest)
    if (!match) return modules
    if (match[1]) modules.push(match[1])
    rest = skipHeaderTrivia(rest.slice(match[0].length))
  }
}

/**
 * The .lean files `target` needs, dependencies first, so each can be compiled before the file that imports it.
 * Only imports that name a given file count (`import Shapes` -> Shapes.lean); the rest is the library.
 */
export function leanBuildOrder(
  target: string,
  sources: LeanFiles
): { order: string[]; error?: undefined } | { order?: undefined; error: string } {
  const order: string[] = []
  const done = new Set<string>()
  const path: string[] = []
  const visit = (file: string): string | undefined => {
    if (done.has(file)) return undefined
    const at = path.indexOf(file)
    if (at !== -1) return `These files import each other in a circle: ${[...path.slice(at), file].join(' -> ')}`
    path.push(file)
    for (const module of leanImports(sources[file]!)) {
      const dependency = `${module}.lean`
      if (Object.hasOwn(sources, dependency)) {
        const error = visit(dependency)
        if (error) return error
      }
    }
    path.pop()
    done.add(file)
    if (file !== target) order.push(file)
    return undefined
  }
  const error = visit(target)
  return error ? { error } : { order }
}
