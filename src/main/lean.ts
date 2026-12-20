import { type ChildProcess, spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { homedir, tmpdir, setPriority, constants } from 'node:os'
import { delimiter, join } from 'node:path'
import {
  LEAN_MAIN_FILE,
  LEAN_MAX_CHARS,
  LEAN_TOOLCHAIN,
  leanBuildOrder,
  leanFilesProblem,
  type LeanInstallResult,
  type LeanMessage,
  type LeanResult,
  type LeanSetupStatus
} from '../shared/lean'
import { ensurePlausible, plausibleReady, usesPlausible } from './lean-packages'

const MAX_OUTPUT_BYTES = 2_000_000
const MAX_TIMEOUT_MS = 60_000
const PACKAGE_EXTRA_MS = 15_000

const exe = process.platform === 'win32' ? '.exe' : ''

const elanHome = () => process.env.ELAN_HOME || join(homedir(), '.elan')
const elanBinary = () => join(elanHome(), 'bin', `elan${exe}`)
const pinnedLean = () =>
  join(elanHome(), 'toolchains', LEAN_TOOLCHAIN.replace('/', '--').replace(':', '---'), 'bin', `lean${exe}`)

/** Only the pinned version: other Lean versions can print and check things differently. */
export function findLean(): string | null {
  return existsSync(pinnedLean()) ? pinnedLean() : null
}

// The official elan installers, without a default toolchain: Studylus installs exactly the version it needs.
const ELAN_INSTALL =
  process.platform === 'win32'
    ? {
        file: 'powershell.exe',
        args: [
          '-NoProfile',
          '-ExecutionPolicy',
          'Bypass',
          '-Command',
          "$ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue'; $f = Join-Path $env:TEMP 'elan-init.ps1'; " +
            "try { Invoke-WebRequest -UseBasicParsing -Uri 'https://elan.lean-lang.org/elan-init.ps1' -OutFile $f; & $f -NoPrompt 1 -DefaultToolchain none; $code = $LASTEXITCODE } " +
            'finally { Remove-Item $f -ErrorAction SilentlyContinue }; exit $code'
        ],
        // curl.exe: in Windows PowerShell 5.1 plain `curl` is Invoke-WebRequest and does not know -O.
        manual:
          'curl.exe -O --location https://elan.lean-lang.org/elan-init.ps1; powershell -ExecutionPolicy Bypass -f elan-init.ps1 -DefaultToolchain none; del elan-init.ps1'
      }
    : {
        file: 'sh',
        args: ['-c', 'curl -sSf https://elan.lean-lang.org/elan-init.sh | sh -s -- -y --default-toolchain none'],
        manual: 'curl https://elan.lean-lang.org/elan-init.sh -sSf | sh -s -- -y --default-toolchain none'
      }

export function leanSetupStatus(): LeanSetupStatus {
  const elan = existsSync(elanBinary())
  const toolchain = existsSync(pinnedLean())
  // The full path: right after installing, elan is not yet on the PATH of the open terminal.
  const elanCommand = process.env.ELAN_HOME
    ? `${process.platform === 'win32' ? '& ' : ''}"${elanBinary()}"`
    : process.platform === 'win32'
      ? '& "$env:USERPROFILE\\.elan\\bin\\elan.exe"'
      : '"$HOME/.elan/bin/elan"'
  const commands = [
    ...(elan ? [] : [ELAN_INSTALL.manual]),
    ...(toolchain ? [] : [`${elanCommand} toolchain install ${LEAN_TOOLCHAIN}`])
  ]
  return { elan, toolchain, commands }
}

function runStep(file: string, args: string[], onLog: (text: string) => void, signal: AbortSignal): Promise<string | null> {
  if (signal.aborted) return Promise.resolve('Cancelled.')
  return new Promise((resolve) => {
    const child = spawn(file, args, { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true, detached: process.platform !== 'win32' })
    const onAbort = () => killTree(child)
    signal.addEventListener('abort', onAbort)
    child.stdout.on('data', (chunk: Buffer) => onLog(chunk.toString('utf8')))
    child.stderr.on('data', (chunk: Buffer) => onLog(chunk.toString('utf8')))
    child.on('error', (error) => {
      signal.removeEventListener('abort', onAbort)
      resolve(error.message)
    })
    child.on('close', (code) => {
      signal.removeEventListener('abort', onAbort)
      resolve(signal.aborted ? 'Cancelled.' : code === 0 ? null : `Exited with code ${code}.`)
    })
  })
}

/** Resolves to undefined as soon as the signal is aborted. The work itself goes on, because other runs share it. */
function unlessAborted<T>(work: Promise<T>, signal?: AbortSignal): Promise<T | undefined> {
  if (!signal) return work
  return new Promise((resolve, reject) => {
    const onAbort = () => resolve(undefined)
    if (signal.aborted) onAbort()
    signal.addEventListener('abort', onAbort)
    work.then(resolve, reject).finally(() => signal.removeEventListener('abort', onAbort))
  })
}

/** Installs elan if needed, then the pinned toolchain. Only ever started by a click of the learner. */
export async function installLean(onLog: (text: string) => void, signal: AbortSignal): Promise<LeanInstallResult> {
  if (!existsSync(elanBinary())) {
    onLog('Installing elan, the Lean version manager …\n')
    const error = await runStep(ELAN_INSTALL.file, ELAN_INSTALL.args, onLog, signal)
    if (error || !existsSync(elanBinary())) return { ok: false, error: error ?? 'elan was not installed.' }
  }
  if (!existsSync(pinnedLean())) {
    onLog(`Installing ${LEAN_TOOLCHAIN} …\n`)
    const error = await runStep(elanBinary(), ['toolchain', 'install', LEAN_TOOLCHAIN], onLog, signal)
    if (error || !existsSync(pinnedLean())) return { ok: false, error: error ?? 'Lean was not installed.' }
  }
  if (!plausibleReady()) {
    onLog('Preparing the package for property-based testing. This takes about a minute …\n')
    // Not fatal: the first run that needs the package tries again and reports the problem.
    await unlessAborted(ensurePlausible(pinnedLean()), signal).catch((error: unknown) => onLog(`${String(error)}\n`))
    if (signal.aborted) return { ok: false, error: 'Cancelled.' }
  }
  onLog('Lean is ready.\n')
  return { ok: true }
}

function killTree(child: ChildProcess): void {
  if (child.pid === undefined || child.exitCode !== null) return
  // Installers start further processes, which kill() would leave running: stop the whole tree or group.
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' }).on('error', () => child.kill())
  } else {
    try {
      process.kill(-child.pid, 'SIGKILL')
    } catch {
      child.kill('SIGKILL')
    }
  }
}

function parseMessages(stdout: string): LeanMessage[] {
  const messages: LeanMessage[] = []
  for (const line of stdout.split('\n')) {
    if (!line.startsWith('{')) continue
    try {
      const raw = JSON.parse(line) as {
        severity: LeanMessage['severity']
        pos: { line: number; column: number }
        endPos?: { line: number; column: number } | null
        data: string
        caption?: string
        kind?: string
        fileName?: string
      }
      const file = raw.fileName?.split(/[\\/]/).pop()
      messages.push({
        severity: raw.severity,
        line: raw.pos.line,
        column: raw.pos.column,
        endLine: raw.endPos?.line ?? raw.pos.line,
        endColumn: raw.endPos?.column ?? raw.pos.column,
        text: raw.data,
        kind: raw.kind ?? '',
        ...(file && file !== LEAN_MAIN_FILE ? { file } : {})
      })
    } catch {
      // Not a message line, e.g. a crash report.
    }
  }
  return messages
}

interface StepResult {
  out: Buffer[]
  err: Buffer[]
  code: number | null
  error?: string
}

/**
 * Checks and evaluates one Lean file in a fresh temporary folder. Not a sandbox: `#eval` can use IO.
 * Resolves after Lean has ended, been stopped through `signal` or reached the time limit.
 *
 * `code` is the file called `name` (default Main.lean); `files` are the other files of the exercise, written next
 * to it. Lean imports them as modules: each .lean file the checked file needs is compiled to an .olean first
 * (`lean -o`, dependencies first) and found through LEAN_PATH. Time limit, output cap and stop cover all steps together.
 * `import Plausible` works too: the bundled package is compiled before the first use, outside the time limit.
 */
export async function runLean(
  code: string,
  timeoutMs: number,
  signal?: AbortSignal,
  files?: unknown,
  name: unknown = LEAN_MAIN_FILE
): Promise<LeanResult> {
  if (typeof code !== 'string' || code.length > LEAN_MAX_CHARS) {
    return { messages: [], status: 'error', error: 'The code is too long.' }
  }
  const problem = leanFilesProblem(code, name, files)
  if (problem) return { messages: [], status: 'error', error: problem }
  const target = name as string
  const sources: Record<string, string> = { ...(files as Record<string, string> | undefined), [target]: code }
  const plan = leanBuildOrder(target, sources)
  if (!plan.order) return { messages: [], status: 'error', error: plan.error }
  const lean = findLean()
  if (!lean) return { messages: [], status: 'missing' }
  if (signal?.aborted) return { messages: [], status: 'stopped' }
  let packageDir: string | undefined
  if (usesPlausible([target, ...plan.order].map((file) => sources[file]!))) {
    try {
      packageDir = await unlessAborted(ensurePlausible(lean), signal)
    } catch (error) {
      return { messages: [], status: 'error', error: error instanceof Error ? error.message : String(error) }
    }
  }
  if (signal?.aborted) return { messages: [], status: 'stopped' }
  // With Plausible, loading takes about 2 s and every #eval about 0.3 s more, also for correct code.
  const extra = packageDir ? PACKAGE_EXTRA_MS : 0
  const limit = Math.min(Math.max(Number(timeoutMs) || 0, 1_000) + extra, MAX_TIMEOUT_MS)
  const dir = await mkdtemp(join(tmpdir(), 'studylus-lean-'))
  try {
    await writeFile(join(dir, 'lean-toolchain'), `${LEAN_TOOLCHAIN}\n`)
    for (const [fileName, text] of Object.entries(sources)) await writeFile(join(dir, fileName), text)
    // Without imports of own files the command stays exactly as it is for a single file.
    const modules = plan.order.length > 0
    const steps = [
      ...plan.order.map((file) => ['--json', '--root=.', '-o', `build/${file.slice(0, -5)}.olean`, file]),
      modules ? ['--json', '--root=.', target] : ['--json', target]
    ]
    if (modules) await mkdir(join(dir, 'build'))
    const searchPath = [...(modules ? [join(dir, 'build')] : []), ...(packageDir ? [packageDir] : [])]
    const env = searchPath.length > 0 ? { ...process.env, LEAN_PATH: searchPath.join(delimiter) } : undefined

    let status: LeanResult['status'] | undefined
    let size = 0
    let child: ChildProcess | undefined
    const end = (reason: LeanResult['status']) => {
      status ??= reason
      if (child) killTree(child)
    }
    const timer = setTimeout(() => end('timeout'), limit)
    const onAbort = () => end('stopped')
    signal?.addEventListener('abort', onAbort)
    if (signal?.aborted) onAbort()
    const step = (args: string[]) =>
      new Promise<StepResult>((resolve) => {
        // Kept apart: a line on stderr must not split a JSON line on stdout.
        const result: StepResult = { out: [], err: [], code: null }
        if (status) return resolve(result)
        const proc = spawn(lean, ['-j2', ...args], {
          cwd: dir,
          env,
          stdio: ['ignore', 'pipe', 'pipe'],
          windowsHide: true,
          // Own process group on Unix, so killTree also stops what #eval started.
          detached: process.platform !== 'win32'
        })
        child = proc
        // Leave CPU time for the UI during elaboration and #eval.
        if (proc.pid) {
          try {
            setPriority(proc.pid, constants.priority.PRIORITY_BELOW_NORMAL)
          } catch {
            // The process may already have exited or priority changes may be denied.
          }
        }
        const collect = (into: Buffer[]) => (chunk: Buffer) => {
          size += chunk.length
          if (size > MAX_OUTPUT_BYTES) end('too-much-output')
          else into.push(chunk)
        }
        proc.stdout.on('data', collect(result.out))
        proc.stderr.on('data', collect(result.err))
        proc.on('error', (error) => resolve({ ...result, error: error.message }))
        proc.on('close', (exitCode) => resolve({ ...result, code: exitCode }))
      })

    try {
      const messages: LeanMessage[] = []
      let last: StepResult = { out: [], err: [], code: null }
      let moduleFailed = false
      for (const [index, args] of steps.entries()) {
        last = await step(args)
        messages.push(...parseMessages(Buffer.concat(last.out).toString('utf8')))
        // A module that does not compile has no .olean: importing it would only add a confusing second error.
        moduleFailed = index < steps.length - 1 && last.code !== 0
        if (status || last.error || moduleFailed) break
      }
      const text = Buffer.concat([...last.out, ...last.err]).toString('utf8')
      if (status) return { messages, status }
      if (last.error) return { messages, status: 'error', error: last.error }
      // Too many waiting calls end the whole process: what it wanted to print before is lost.
      const errors = Buffer.concat(last.err).toString('utf8')
      // Only a failed run counts: a task may print such text itself in a run that ends normally.
      const failed = last.code !== 0
      if (failed && /deep recursion|stack overflow/i.test(errors)) {
        const deepIn = /^#1 (\S+)/m.exec(errors)?.[1]
        return { messages, status: 'deep-recursion', ...(deepIn ? { deepIn } : {}) }
      }
      if (failed && messages.length === 0) {
        return { messages, status: 'error', error: text.trim().slice(0, 500) || 'Lean stopped without a message.' }
      }
      return { messages, status: 'done' }
    } finally {
      clearTimeout(timer)
      signal?.removeEventListener('abort', onAbort)
    }
  } finally {
    await rm(dir, { recursive: true, force: true, maxRetries: 3 }).catch(() => {})
  }
}
