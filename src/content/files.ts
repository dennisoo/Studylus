import { DEFAULT_CONTENT_VERSION } from '../shared/topic'

// All content files are bundled as text. One folder at content/<area>/<topic>/<item>/ is one item
// of a topic: a lesson, a prediction or an exercise.

const rawFiles = import.meta.glob('../../content/*/*/*/*', {
  eager: true,
  query: '?raw',
  import: 'default'
}) as Record<string, string>

// Extra files of an exercise with several files: starter/ and solution/ hold the files the learner edits,
// files/ the read-only ones.
const rawExtraFiles = import.meta.glob('../../content/*/*/*/{starter,solution,files}/*', {
  eager: true,
  query: '?raw',
  import: 'default'
}) as Record<string, string>

// Git on Windows can check files out with CRLF, but the editor only knows LF: unchanged code would look edited.
const withLf = (text: string) => text.replaceAll('\r\n', '\n')

/** Files of each item folder by name, keyed by the folder path. */
export const ITEM_FOLDERS = new Map<string, Record<string, string>>()

for (const [path, content] of Object.entries(rawFiles)) {
  const slash = path.lastIndexOf('/')
  if (slash === -1) continue
  const dir = path.slice(0, slash)
  const bucket = ITEM_FOLDERS.get(dir) ?? {}
  bucket[path.slice(slash + 1)] = withLf(content)
  ITEM_FOLDERS.set(dir, bucket)
}

export function requireFile(dir: string, files: Record<string, string>, name: string): string {
  const value = files[name]
  if (value === undefined) {
    throw new Error(`${dir} is missing ${name}`)
  }
  return value
}

export function requireCodeFile(dir: string, files: Record<string, string>, base: string): string {
  const prefix = `${base}.`
  const matches = Object.keys(files)
    .filter((name) => name.startsWith(prefix) && !name.endsWith('.json') && !name.endsWith('.md'))
    .sort()
  if (matches.length !== 1) {
    throw new Error(`${dir} must contain exactly one code file for ${base}.*`)
  }
  return files[matches[0]!]!
}

/** Texts per language from files like task.en.md, keyed by the language code. */
export function filesByLocale(files: Record<string, string>, base: string, extension: string): Record<string, string> {
  const pattern = new RegExp(`^${base}\\.([a-z0-9-]+)\\.${extension}$`, 'i')
  const result: Record<string, string> = {}
  for (const [name, content] of Object.entries(files)) {
    const match = pattern.exec(name)
    if (match) result[match[1]!.toLowerCase()] = content
  }
  return result
}

/** "content/python/lists/02-sum" -> "lists" */
export const topicFolderOf = (dir: string) => dir.split('/').at(-2)!

/** Parse optional positive integer contentVersion metadata (defaults to 1). */
export function parseContentVersion(dir: string, value: unknown): number {
  if (value === undefined) return DEFAULT_CONTENT_VERSION
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1) {
    throw new Error(`${dir} has invalid contentVersion: expected a positive integer`)
  }
  return value
}

/** "starter/shapes.py" etc. of each item folder, keyed by the folder path. */
export const EXTRA_FILES = new Map<string, Record<string, string>>()

for (const [path, content] of Object.entries(rawExtraFiles)) {
  const parts = path.split('/')
  const dir = parts.slice(0, -2).join('/')
  const bucket = EXTRA_FILES.get(dir) ?? {}
  bucket[parts.slice(-2).join('/')] = withLf(content)
  EXTRA_FILES.set(dir, bucket)
}

const FILE_NAME = /^[A-Za-z][A-Za-z0-9_]*\.[A-Za-z0-9]+$/
// Names the runtimes use themselves.
const RESERVED = /^(main\.|Main\.|tests\.|solution\.|solution_check\.|coach\.|constraints\.|studylus)/

/** Extra files of an exercise: editable ones need starter/ and solution/, read-only ones are in files/. */
export function readExtraFiles(dir: string): {
  extraFiles: { name: string; readOnly: boolean }[]
  starterFiles: Record<string, string>
  solutionFiles: Record<string, string>
} {
  const found = EXTRA_FILES.get(dir) ?? {}
  const inFolder = (folder: string) =>
    Object.keys(found)
      .filter((path) => path.startsWith(`${folder}/`))
      .map((path) => path.slice(folder.length + 1))
      .sort()
  const editable = inFolder('starter')
  const readOnly = inFolder('files')
  const solutions = inFolder('solution')
  if (solutions.join() !== editable.join()) {
    throw new Error(`${dir}: starter/ and solution/ must hold the same file names`)
  }
  const starterFiles: Record<string, string> = {}
  const solutionFiles: Record<string, string> = {}
  for (const name of [...editable, ...readOnly]) {
    if (!FILE_NAME.test(name) || RESERVED.test(name)) throw new Error(`${dir}: file name ${name} is not allowed`)
    if (editable.includes(name) && readOnly.includes(name)) throw new Error(`${dir}: ${name} is in starter/ and files/`)
  }
  for (const name of editable) {
    starterFiles[name] = found[`starter/${name}`]!
    solutionFiles[name] = found[`solution/${name}`]!
  }
  for (const name of readOnly) {
    starterFiles[name] = found[`files/${name}`]!
    solutionFiles[name] = found[`files/${name}`]!
  }
  return {
    extraFiles: [
      ...editable.map((name) => ({ name, readOnly: false })),
      ...readOnly.map((name) => ({ name, readOnly: true }))
    ],
    starterFiles,
    solutionFiles
  }
}
