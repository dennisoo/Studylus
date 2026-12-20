import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { setTimeout } from 'node:timers/promises'
import { LEAN_VERSION, leanBuildOrder, leanImports } from '../shared/lean'

// Part of the app, so property-based testing needs no network, no git and no Lake on the learner's computer.
const bundled = import.meta.glob<string>('../../vendor/plausible/**/*.lean', { query: '?raw', import: 'default', eager: true })
/** "Plausible/Gen.lean" -> text */
const SOURCES = Object.fromEntries(Object.entries(bundled).map(([path, text]) => [path.split('/vendor/plausible/')[1]!, text]))

let root = join(tmpdir(), 'studylus-lean-packages')
/** The app keeps the compiled package with its own data; tests share one in the temp folder. */
export const setLeanPackageRoot = (dir: string) => void (root = dir)
const builtDir = () => join(root, `plausible-${LEAN_VERSION}`)

export const usesPlausible = (sources: Iterable<string>) =>
  [...sources].some((text) => leanImports(text).some((module) => module.split('.')[0] === 'Plausible'))

// This file is compiled last. A folder without it is damaged and is built again.
export const plausibleReady = () => existsSync(join(builtDir(), 'Plausible.olean'))

function compile(lean: string, dir: string, module: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const path = module.replaceAll('.', '/')
    const child = spawn(lean, ['--root=.', '-o', `${path}.olean`, `${path}.lean`], {
      cwd: dir,
      env: { ...process.env, LEAN_PATH: dir },
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true
    })
    const stop = () => child.kill()
    process.once('exit', stop)
    let output = ''
    child.stdout.on('data', (chunk: Buffer) => (output += chunk.toString('utf8')))
    child.stderr.on('data', (chunk: Buffer) => (output += chunk.toString('utf8')))
    child.on('error', (error) => {
      process.off('exit', stop)
      reject(error)
    })
    child.on('close', (code) => {
      process.off('exit', stop)
      if (code === 0) resolve()
      else reject(new Error(`Could not prepare the test package (${module}): ${output.trim().slice(0, 300)}`))
    })
  })
}

/** A virus scanner may hold a new file open for a moment; Windows then refuses to rename the folder. */
async function renameWithRetry(from: string, to: string): Promise<void> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await rename(from, to)
    } catch (error) {
      if (attempt === 5 || plausibleReady()) throw error
      await setTimeout(300)
    }
  }
}

async function build(lean: string): Promise<void> {
  await mkdir(root, { recursive: true })
  const dir = await mkdtemp(join(root, 'build-'))
  try {
    // leanBuildOrder looks for "<module>.lean", so the sources are named by module here.
    const byModule = Object.fromEntries(Object.entries(SOURCES).map(([file, text]) => [file.replaceAll('/', '.'), text]))
    const { order, error } = leanBuildOrder('Plausible.lean', byModule)
    if (!order) throw new Error(error)
    for (const [file, text] of Object.entries(SOURCES)) {
      await mkdir(dirname(join(dir, file)), { recursive: true })
      await writeFile(join(dir, file), text)
    }
    for (const file of [...order, 'Plausible.lean']) await compile(lean, dir, file.slice(0, -5))
    // Renamed only when complete, so a build that was cut off never counts as ready.
    if (!plausibleReady()) await rm(builtDir(), { recursive: true, force: true, maxRetries: 3 })
    await renameWithRetry(dir, builtDir()).catch((reason: unknown) => {
      if (!plausibleReady()) throw reason
    })
  } finally {
    await rm(dir, { recursive: true, force: true, maxRetries: 3 }).catch(() => {})
  }
}

let building: Promise<void> | undefined

/** The folder with the compiled package. The first call compiles it (about a minute), later ones return at once. */
export async function ensurePlausible(lean: string): Promise<string> {
  if (!plausibleReady()) {
    building ??= build(lean).finally(() => (building = undefined))
    await building
  }
  return builtDir()
}
