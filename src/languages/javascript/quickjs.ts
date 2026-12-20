import {
  newQuickJSWASMModuleFromVariant,
  newVariant,
  type QuickJSContext,
  type QuickJSHandle,
  type QuickJSRuntime,
  type QuickJSWASMModule,
  shouldInterruptAfterDeadline
} from 'quickjs-emscripten-core'
import variant from '@jitl/quickjs-wasmfile-release-sync'
import { checkJsonImports } from './lint'

export const JS_MEMORY_LIMIT_BYTES = 32 * 1024 * 1024
// Chromium workers only get about 500 KB of call stack (Node: 984 KB). With 256 KB here, the host stack overflows first
// and QuickJS aborts instead of throwing. Unit tests in Node do not show this, tests/etappe7.test.ts does.
export const JS_MAX_STACK_BYTES = 96 * 1024

export interface QuickJSRunOptions {
  timeoutMs?: number
  onOutput?: (text: string) => void
  readLine?: (prompt?: string) => string
}

export interface JsErrorInfo {
  name: string
  message: string
  stack: string
  line?: number
  /** File of `line`. Missing: main.js. */
  file?: string
}

/** The learner's other files, by name. Missing or empty: main.js runs as a plain script. */
export type JsFiles = Readonly<Record<string, string>>

export const hasJsFiles = (files?: JsFiles): files is JsFiles => files !== undefined && Object.keys(files).length > 0

const MODULE_NAME = /^\.\/([A-Za-z][A-Za-z0-9_]*\.[A-Za-z0-9]+)$/

/**
 * Lets modules import the given files by "./name.js" and nothing else: no filesystem, no network, no main.js.
 * JSON files only come as default export; QuickJS does not pass import attributes to the loader, so
 * checkJsonImports makes the learner write them as Node does.
 */
export function installJsModules(rt: QuickJSRuntime, files: JsFiles): void {
  rt.setModuleLoader(
    (name) => {
      const text = files[name]
      if (name.startsWith('?')) return { error: new Error(`Cannot find module '${name.slice(1)}'`) }
      if (name.endsWith('.json')) {
        try {
          JSON.parse(text!)
        } catch (error) {
          return { error: new SyntaxError(`${name}: ${(error as Error).message}`) }
        }
        return `export default JSON.parse(${JSON.stringify(text)});`
      }
      if (name.endsWith('.js')) return text!
      return { error: new Error(`Cannot import '${name}': only .js and .json files can be imported`) }
    },
    (_base, requested) => {
      const name = MODULE_NAME.exec(requested)?.[1]
      // An error from the normalizer reaches the loader with an empty name, so the loader reports unknown names.
      return name !== undefined && Object.hasOwn(files, name) ? name : `?${requested}`
    }
  )
}

/** Runs main.js: as a module that may import the files, or as a plain script without files. */
export function evalUserCode(ctx: QuickJSContext, rt: QuickJSRuntime, code: string, files?: JsFiles) {
  if (!hasJsFiles(files)) return ctx.evalCode(`"use strict";${code}`, 'main.js', { type: 'global' })
  installJsModules(rt, files)
  return ctx.evalCode(code, 'main.js', { type: 'module' })
}

const moduleCache = new Map<string, Promise<QuickJSWASMModule>>()

export function loadQuickJSModule(wasmLocation?: string): Promise<QuickJSWASMModule> {
  const key = wasmLocation ?? '__default__'
  let pending = moduleCache.get(key)
  if (!pending) {
    pending = wasmLocation
      ? newQuickJSWASMModuleFromVariant(newVariant(variant, { wasmLocation }))
      : newQuickJSWASMModuleFromVariant(variant)
    moduleCache.set(key, pending)
  }
  return pending
}

const VM_FORMAT_HELPERS = `(function () {
  function fmtNested(val, seen) {
    if (val === null) return "null";
    if (val === undefined) return "undefined";
    const t = typeof val;
    if (t === "string") return JSON.stringify(val);
    if (t === "number") return Object.is(val, -0) ? "-0" : String(val);
    if (t === "bigint") return val.toString() + "n";
    if (t === "boolean" || t === "symbol") return String(val);
    if (t === "function") return "[Function" + (val.name ? ": " + val.name : "") + "]";
    if (seen.has(val)) return "[Circular]";
    seen.add(val);
    try {
      if (val instanceof Error) return val.name + (val.message ? ": " + val.message : "");
      if (val instanceof Date) return Number.isNaN(val.getTime()) ? "Invalid Date" : val.toISOString();
      if (val instanceof RegExp) return val.toString();
      if (Array.isArray(val)) {
        const parts = [];
        for (let i = 0; i < val.length; i++) {
          parts.push(i in val ? fmtNested(val[i], seen) : "<empty>");
        }
        return "[" + parts.join(", ") + "]";
      }
      if (val instanceof Set) {
        const parts = [];
        for (const item of val) parts.push(fmtNested(item, seen));
        return "Set(" + val.size + ") {" + (parts.length ? " " + parts.join(", ") + " " : "") + "}";
      }
      if (val instanceof Map) {
        const parts = [];
        for (const [k, v] of val) parts.push(fmtNested(k, seen) + " => " + fmtNested(v, seen));
        return "Map(" + val.size + ") {" + (parts.length ? " " + parts.join(", ") + " " : "") + "}";
      }
      const keys = Object.keys(val);
      if (keys.length === 0) return "{}";
      const parts = keys.map((k) => k + ": " + fmtNested(val[k], seen));
      return "{ " + parts.join(", ") + " }";
    } finally {
      seen.delete(val);
    }
  }
  function fmtArg(val) {
    if (typeof val === "string") return val;
    return fmtNested(val, new Set());
  }
  function makeConsole(emit) {
    const log = (...args) => emit(args.map(fmtArg).join(" ") + "\\n");
    return Object.freeze({ log, info: log, warn: log, error: log });
  }
  return { fmtNested, fmtArg, makeConsole };
})()`

export function extractMainJsLine(stack?: string): number | undefined {
  if (!stack) return undefined
  let line: number | undefined
  for (const match of stack.matchAll(/\(main\.js:(\d+)(?::\d+)?\)/g)) {
    line = Number(match[1])
  }
  if (line !== undefined) return line
  for (const match of stack.matchAll(/\bmain\.js:(\d+)(?::\d+)?/g)) {
    line = Number(match[1])
  }
  return line
}

export function extractFirstMainJsLine(stack?: string): number | undefined {
  if (!stack) return undefined
  const match = /\(main\.js:(\d+)(?::\d+)?\)|\bmain\.js:(\d+)(?::\d+)?/.exec(stack)
  if (!match) return undefined
  return Number(match[1] ?? match[2])
}

const USER_FRAME = /\b([A-Za-z][A-Za-z0-9_]*\.js):(\d+)(?::\d+)?/g

/** First stack frame in a file of the learner (not the tests, not the helpers). */
export function extractFirstUserLocation(stack?: string): { file: string; line: number } | undefined {
  for (const match of stack?.matchAll(USER_FRAME) ?? []) {
    if (match[1] !== 'tests.js') return { file: match[1]!, line: Number(match[2]) }
  }
  return undefined
}

export function isStackOverflowError(info: JsErrorInfo): boolean {
  return (
    (info.name === 'InternalError' || info.name === 'RangeError') &&
    /stack overflow|Maximum call stack/i.test(info.message)
  )
}

export function readJsError(ctx: QuickJSContext, errHandle: QuickJSHandle): JsErrorInfo {
  const dumped = ctx.dump(errHandle) as unknown
  if (dumped && typeof dumped === 'object') {
    const obj = dumped as { name?: unknown; message?: unknown; stack?: unknown }
    const name = typeof obj.name === 'string' ? obj.name : 'Error'
    const message = typeof obj.message === 'string' ? obj.message : String(dumped)
    const stack = typeof obj.stack === 'string' ? obj.stack : ''
    const at = extractFirstUserLocation(stack)
    return {
      name,
      message,
      stack,
      ...(at ? { line: at.line, ...(at.file !== 'main.js' ? { file: at.file } : {}) } : {})
    }
  }
  const message = typeof dumped === 'string' ? dumped : String(dumped)
  return { name: 'Error', message, stack: '' }
}

export function formatJsErrorMessage(info: JsErrorInfo): string {
  if (info.name === 'InternalError' && info.message === 'interrupted') {
    return 'Time limit exceeded (possible infinite loop).'
  }
  const base = info.message ? `${info.name}: ${info.message}` : info.name
  if (info.line === undefined) return base
  return info.file ? `${base} (${info.file}, line ${info.line})` : `${base} (line ${info.line})`
}

export function formatJsRuntimeStack(info: JsErrorInfo): string {
  const header = info.message ? `${info.name}: ${info.message}` : info.name
  const mainLines = info.stack
    .split(/\r?\n/)
    .filter((line) => new RegExp(USER_FRAME.source).test(line) && !line.includes('tests.js:'))
  if (mainLines.length === 0) return `${header}\n`
  return `${header}\n${mainLines.join('\n')}\n`
}

export function withQuickJSContext<T>(
  qjs: QuickJSWASMModule,
  options: QuickJSRunOptions,
  fn: (ctx: QuickJSContext, rt: QuickJSRuntime) => T
): T {
  const rt = qjs.newRuntime()
  rt.setMemoryLimit(JS_MEMORY_LIMIT_BYTES)
  rt.setMaxStackSize(JS_MAX_STACK_BYTES)
  if (options.timeoutMs !== undefined) {
    rt.setInterruptHandler(shouldInterruptAfterDeadline(Date.now() + options.timeoutMs))
  }
  const ctx = rt.newContext()
  const handles: QuickJSHandle[] = []
  const track = <H extends QuickJSHandle>(h: H): H => {
    handles.push(h)
    return h
  }

  try {
    const emitFn = track(
      ctx.newFunction('__emit', (arg) => {
        options.onOutput?.(ctx.getString(arg))
      })
    )
    const readFn = track(
      ctx.newFunction('__readLine', (promptHandle) => {
        if (!options.readLine) {
          throw new Error('EOFError: program requested input where none was provided')
        }
        const prompt = promptHandle && ctx.typeof(promptHandle) !== 'undefined' ? ctx.getString(promptHandle) : ''
        const line = options.readLine(prompt)
        return ctx.newString(line)
      })
    )
    ctx.setProp(ctx.global, '__studylusEmit', emitFn)
    ctx.setProp(ctx.global, 'readline', readFn)

    const setupResult = ctx.evalCode(
      `(${VM_FORMAT_HELPERS}).makeConsole(__studylusEmit)`,
      '__studylus_console__.js',
      { type: 'global' }
    )
    if (setupResult.error) {
      const err = readJsError(ctx, setupResult.error)
      setupResult.error.dispose()
      throw new Error(`Console setup failed: ${err.message}`)
    }
    track(setupResult.value)
    ctx.setProp(ctx.global, 'console', setupResult.value)
    // Remove temporary host bridge once console holds the closure.
    const cleanupRes = ctx.evalCode('delete globalThis.__studylusEmit', '__studylus_cleanup__.js', {
      type: 'global'
    })
    if (cleanupRes.error) {
      cleanupRes.error.dispose()
    } else {
      cleanupRes.value.dispose()
    }

    return fn(ctx, rt)
  } finally {
    for (let i = handles.length - 1; i >= 0; i--) {
      handles[i]!.dispose()
    }
    ctx.dispose()
    rt.dispose()
  }
}

export function runJsProgramSync(
  qjs: QuickJSWASMModule,
  code: string,
  options: {
    timeoutMs?: number
    onOutput?: (text: string) => void
    readLine?: (prompt?: string) => string
  } = {},
  files?: JsFiles
): { error?: JsErrorInfo } {
  const emit = options.onOutput ?? (() => {})
  return withQuickJSContext(
    qjs,
    {
      timeoutMs: options.timeoutMs,
      onOutput: emit,
      readLine: (prompt) => {
        if (prompt) emit(prompt)
        if (!options.readLine) {
          throw new Error('EOFError: input is not available here')
        }
        return options.readLine(prompt)
      }
    },
    (ctx, rt) => {
      const check = checkJsonImports(code, files)
      if (check) return { error: check }
      const result = evalUserCode(ctx, rt, code, files)
      if (result.error) {
        const info = readJsError(ctx, result.error)
        result.error.dispose()
        return { error: info }
      }
      result.value.dispose()
      const jobRes = rt.executePendingJobs()
      if (jobRes.error) {
        const info = readJsError(ctx, jobRes.error)
        jobRes.error.dispose()
        return { error: info }
      }
      return {}
    }
  )
}
