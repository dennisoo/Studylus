import { createHash, randomUUID } from 'node:crypto'
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { LeanExec } from '../src/languages/lean/check'
import { runLean } from '../src/main/lean'
import type { LeanResult } from '../src/shared/lean'

// shortcut: old results are never deleted, remove this folder when it gets large (or to run everything again).
const CACHE_DIR = join(process.cwd(), 'node_modules/.cache/studylus-lean')
mkdirSync(CACHE_DIR, { recursive: true })

// How Lean is run, with which version and package: a change here makes every stored result invalid.
const RUNNER = ['src/main/lean.ts', 'src/main/lean-packages.ts', 'src/shared/lean.ts', 'vendor/plausible/README.md']
  .map((file) => readFileSync(join(process.cwd(), file), 'utf8'))
  .join('\n')

const running = new Map<string, Promise<LeanResult>>()

/**
 * runLean for the content tests: the same files give the same result, so they run once, also across test files and
 * test runs. Only finished runs are stored, never a timeout or a crash. tests/lean.test.ts uses the real runLean.
 */
export const runLeanCached: LeanExec = (code, timeoutMs, _signal, files) => {
  const key = createHash('sha256').update(JSON.stringify([RUNNER, code, files])).digest('hex')
  const started = running.get(key)
  if (started) return started
  const path = join(CACHE_DIR, `${key}.json`)
  const run = (async () => {
    try {
      return JSON.parse(readFileSync(path, 'utf8')) as LeanResult
    } catch {
      // Not stored yet.
    }
    const result = await runLean(code, timeoutMs, undefined, files)
    if (result.status === 'done') {
      // Renamed in one step: another test file never reads half a result.
      const temporary = `${path}.${randomUUID()}`
      writeFileSync(temporary, JSON.stringify(result))
      try {
        renameSync(temporary, path)
      } catch {
        // Windows refuses while another test file reads the same result; then it is stored already.
      }
    }
    return result
  })()
  running.set(key, run)
  return run
}
