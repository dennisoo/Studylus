import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { initSync, PositionEncoding, Workspace } from '@astral-sh/ruff-wasm-web'
import katex from 'katex'
import { loadPyodide, type PyodideInterface } from 'pyodide'
import type { QuickJSWASMModule } from 'quickjs-emscripten-core'
import { beforeAll, describe, expect, test } from 'vitest'
import {
  collectRequiredPackages,
  PYODIDE_CACHE_DIR,
  resolvePyodideWheels
} from '../scripts/pyodide-packages.mjs'
import { CARDS, EXERCISES, getArea, getAreaCards, getAreaPuzzles, getDeckCards } from '../src/content/exercises'
import { LESSONS } from '../src/content/lessons'
import { getPlacementPack } from '../src/content/placement'
import { PREDICTS } from '../src/content/predicts'
import { findLessonById, findTopicByItemId, getPathTopics, intermediatePathFrom, TOPICS } from '../src/content/topics'
import { lintJavaScript } from '../src/languages/javascript/lint'
import { buildTestFile, lintIssues, parseTestResults, withConstraints } from '../src/languages/lean/check'
import { formatJsErrorMessage, loadQuickJSModule, runJsProgramSync } from '../src/languages/javascript/quickjs'
import { evalJsExpression, runJsTestsSync } from '../src/languages/javascript/test_runner'
import { recordJsTrace } from '../src/languages/javascript/trace'
import { RUFF_SETTINGS } from '../src/languages/python/lint'
import { runLean } from '../src/main/lean'
import type { ExerciseConstraints, ExerciseInput, TestRunResult } from '../src/shared/exercise'
import { isPropertyReport, LEAN_VERSION } from '../src/shared/lean'
import { figureTexts, findMath, INLINE_MATH } from '../src/shared/math'
import { resolveLanguageVersion, sameOutputText } from '../src/shared/topic'
import type { Trace } from '../src/shared/trace'
import { runLeanCached } from './lean-cache'

const runTestsScript = readFileSync(join(process.cwd(), 'src/languages/python/run_tests.py'), 'utf8')
const plotsScript = readFileSync(join(process.cwd(), 'src/languages/python/plots.py'), 'utf8')
const extraFilesScript = readFileSync(join(process.cwd(), 'src/languages/python/extra_files.py'), 'utf8')
const traceScript = readFileSync(join(process.cwd(), 'src/languages/python/trace.py'), 'utf8')
let pyodide: PyodideInterface
let ruff: Workspace
let quickjs: QuickJSWASMModule
const loadedPackages = new Set<string>()

async function ensurePackages(packages?: readonly string[]): Promise<void> {
  const missing = (packages ?? []).filter((pkg) => !loadedPackages.has(pkg))
  if (missing.length === 0) return
  await pyodide.loadPackage(missing)
  for (const pkg of missing) loadedPackages.add(pkg)
}

beforeAll(async () => {
  pyodide = await loadPyodide({
    packageCacheDir: join(process.cwd(), PYODIDE_CACHE_DIR),
    stdout: () => {},
    stderr: () => {}
  })
  pyodide.runPython(extraFilesScript)
  pyodide.runPython(traceScript)
  pyodide.runPython(pythonInputsScript)
  pyodide.registerJsModule('studylus_page', { show_plot: () => {} })
  pyodide.FS.writeFile('studylus_plots.py', plotsScript)
  pyodide.runPython('import os; os.environ["MPLBACKEND"] = "module://studylus_plots"')
  initSync({ module: readFileSync('node_modules/@astral-sh/ruff-wasm-web/ruff_wasm_bg.wasm') })
  ruff = new Workspace(RUFF_SETTINGS, PositionEncoding.Utf16)
  quickjs = await loadQuickJSModule()
})

/** Checks the `inputs` of a Python exercise: parameter names of the starter, every type and example evaluated next to the solution. */
const pythonInputsScript = `
import ast, collections.abc, json, types, typing

def _matches(value, kind):
    if kind is None or kind is type(None):
        return value is None
    if kind is typing.Any:
        return True
    origin, args = typing.get_origin(kind), typing.get_args(kind)
    if origin in (typing.Union, types.UnionType):
        return any(_matches(value, arg) for arg in args)
    if origin is typing.Literal:
        # True == 1 in Python, so the type has to match as well.
        return any(type(value) is type(arg) and value == arg for arg in args)
    if origin is None:
        if kind is float:
            # PEP 484: an int is accepted where a float is expected.
            return isinstance(value, (int, float)) and not isinstance(value, bool)
        if kind is int:
            return isinstance(value, int) and not isinstance(value, bool)
        return isinstance(value, kind)
    if not isinstance(value, origin):
        return False
    # An Iterable is never walked through: it may be a generator, even an endless one.
    if origin in (list, set, frozenset, collections.abc.Sequence) and args:
        return all(_matches(item, args[0]) for item in value)
    if origin is tuple and args:
        if len(args) == 2 and args[1] is Ellipsis:
            return all(_matches(item, args[0]) for item in value)
        return len(args) == len(value) and all(map(_matches, value, args))
    if origin in (dict, collections.abc.Mapping) and args:
        return all(_matches(k, args[0]) and _matches(v, args[1]) for k, v in value.items())
    return True

def _call_problems(ns, tests_code, name, inputs, kinds):
    """Runs the tests against the solution and checks every argument they pass to the function."""
    import functools, inspect
    problems = []
    fn = ns.get(name)
    if not callable(fn) or not inputs:
        return problems
    signature = inspect.signature(fn)

    @functools.wraps(fn)
    def checked(*args, **kwargs):
        bound = signature.bind(*args, **kwargs)
        for item in inputs:
            if item["name"] in bound.arguments and item["name"] in kinds:
                value = bound.arguments[item["name"]]
                if not _matches(value, kinds[item["name"]]):
                    problems.append(f"a test passes {item['name']}={value!r}, which is not a {item['type']}")
        return fn(*args, **kwargs)

    tests = {}
    exec(compile(tests_code, "tests.py", "exec"), tests)

    def case(_name, call, _expected):
        try:
            call()
        except BaseException:
            pass

    tests["run"](types.SimpleNamespace(**{**ns, name: checked}), case)
    return sorted(set(problems))

def input_problems(solution, starter, tests_code, name, inputs_json):
    inputs = json.loads(inputs_json)
    problems = []
    fn = next((n for n in ast.parse(starter).body if isinstance(n, ast.FunctionDef) and n.name == name), None)
    if fn is not None:
        a = fn.args
        ordered = [*a.posonlyargs, *a.args, *([a.vararg] if a.vararg else []), *a.kwonlyargs, *([a.kwarg] if a.kwarg else [])]
        params = [arg.arg for arg in ordered]
        if not inputs and params:
            return json.dumps(["the function has parameters, but inputs is missing"])
        if params != [i["name"] for i in inputs]:
            problems.append(f"names {[i['name'] for i in inputs]} are not the parameters {params}")
    ns = {}
    exec(compile(solution, "solution_check.py", "exec"), ns)
    scope = {**vars(typing), "Callable": collections.abc.Callable, "Iterable": collections.abc.Iterable,
             "Sequence": collections.abc.Sequence, "Mapping": collections.abc.Mapping, **ns}
    kinds = {}
    for item in inputs:
        try:
            kinds[item["name"]] = eval(item["type"], scope)
            value = eval(item["example"], scope)
        except Exception as error:
            problems.append(f"{item['name']}: {error!r}")
            continue
        if not _matches(value, kinds[item["name"]]):
            problems.append(f"{item['name']}: {item['example']} is not a {item['type']}")
    return json.dumps(problems + _call_problems(ns, tests_code, name, inputs, kinds))
`

/** JavaScript parameter names of a top-level function; undefined when there is none or it destructures. */
function javascriptParams(code: string, name: string): string[] | undefined {
  const match =
    new RegExp(`^function\\*?\\s+${name}\\s*\\(([^)]*)\\)`, 'm').exec(code) ??
    new RegExp(`^(?:const|let)\\s+${name}\\s*=\\s*\\(([^)]*)\\)\\s*=>`, 'm').exec(code)
  if (!match || /[{[]/.test(match[1]!)) return undefined
  return splitTop(match[1]!, ',').map((p) => p.split('=')[0]!.trim()).filter(Boolean)
}

/** Runs the tests against the solution in Node and checks every argument they pass to the function. */
function javascriptCallProblems(solution: string, tests: string, name: string, inputs: readonly ExerciseInput[]): string[] {
  // Direct eval in a sloppy function sees the declarations of solution and tests.
  const [run, lookup] = new Function(`${solution}\n${tests}\nreturn [run, (n) => eval(n)]`)() as [
    (mod: unknown, testCase: (name: string, call: () => unknown) => void) => void,
    (name: string) => unknown
  ]
  const fn = lookup(name) as (...args: unknown[]) => unknown
  const problems = new Set<string>()
  const checked = (...args: unknown[]) => {
    inputs.forEach((input, i) => {
      const value = input.name.startsWith('...') ? args.slice(i) : args[i]
      if (i < args.length && !matchesTsType(value, input.type)) {
        problems.add(`a test passes ${input.name}=${JSON.stringify(value)}, which is not a ${input.type}`)
      }
    })
    return fn(...args)
  }
  const mod = new Proxy({}, { get: (_, key) => (key === name ? checked : lookup(String(key))) })
  run(mod, (_name, call) => {
    try {
      call()
    } catch {
      // Only the arguments count here; the other tests check the results.
    }
  })
  return [...problems].sort()
}

/** Splits at `separator` outside brackets, quotes and arrows. */
function splitTop(text: string, separator: string): string[] {
  const parts: string[] = []
  let depth = 0
  let quote = ''
  let start = 0
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!
    if (quote) {
      if (c === quote) quote = ''
    } else if (c === '"' || c === "'") quote = c
    else if ('([{<'.includes(c)) depth++
    else if (')]}'.includes(c) || (c === '>' && text[i - 1] !== '=')) depth--
    else if (depth === 0 && c === separator) {
      parts.push(text.slice(start, i))
      start = i + 1
    }
  }
  parts.push(text.slice(start))
  return parts.map((part) => part.trim())
}

/** Whether a JavaScript value fits a type in TypeScript notation. Covers the notation the exercises use; anything else fails. */
function matchesTsType(value: unknown, type: string): boolean {
  const t = type.trim()
  const union = splitTop(t, '|')
  if (union.length > 1) return union.some((part) => matchesTsType(value, part))
  if (t.startsWith('(') && t.endsWith(')') && splitTop(t.slice(1, -1), ',').length === 1 && !t.includes('=>')) {
    return matchesTsType(value, t.slice(1, -1))
  }
  if (splitTop(t, '=').length > 1) return typeof value === 'function'
  if (t.endsWith('[]')) return Array.isArray(value) && value.every((item) => matchesTsType(item, t.slice(0, -2)))
  if (/^(['"]).*\1$/.test(t)) return value === t.slice(1, -1)
  if (/^-?\d+(\.\d+)?$/.test(t)) return value === Number(t)
  const generic = /^(\w+)<(.*)>$/.exec(t)
  if (generic) {
    const args = splitTop(generic[2]!, ',')
    switch (generic[1]) {
      case 'Array':
        return Array.isArray(value) && value.every((item) => matchesTsType(item, args[0]!))
      case 'Set':
        return value instanceof Set && [...value].every((item) => matchesTsType(item, args[0]!))
      case 'Map':
        return value instanceof Map && [...value].every(([k, v]) => matchesTsType(k, args[0]!) && matchesTsType(v, args[1]!))
      case 'Record':
        return (
          typeof value === 'object' && value !== null && !Array.isArray(value) &&
          Object.entries(value).every(([k, v]) => matchesTsType(k, args[0]!) && matchesTsType(v, args[1]!))
        )
      default:
        return false
    }
  }
  if (t.startsWith('[') && t.endsWith(']')) {
    const items = t.slice(1, -1).trim() === '' ? [] : splitTop(t.slice(1, -1), ',')
    return Array.isArray(value) && value.length === items.length && items.every((item, i) => matchesTsType(value[i], item))
  }
  if (t.startsWith('{') && t.endsWith('}')) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
    const fields = splitTop(t.slice(1, -1).replace(/;/g, ','), ',').filter(Boolean)
    return fields.every((field) => {
      const [key, ...rest] = splitTop(field, ':')
      const optional = key!.endsWith('?')
      const name = optional ? key!.slice(0, -1).trim() : key!
      const fieldValue = (value as Record<string, unknown>)[name]
      return (optional && fieldValue === undefined) || matchesTsType(fieldValue, rest.join(':'))
    })
  }
  switch (t) {
    case 'number':
    case 'string':
    case 'boolean':
    case 'bigint':
    case 'undefined':
    case 'function':
      return typeof value === t
    case 'null':
      return value === null
    case 'object':
      return typeof value === 'object' && value !== null
    case 'any':
    case 'unknown':
      return true
    default:
      return false
  }
}

/** The files next to main.py for the next Python run: written to the file system, modules of earlier runs forgotten. */
function useExtraFiles(files: Record<string, string> = {}): void {
  pyodide.globals.get('set_extra_files')(JSON.stringify({ files }))
}

async function runWithCode(
  language: string,
  code: string,
  testsCode: string,
  constraints?: ExerciseConstraints,
  files?: Record<string, string>
): Promise<TestRunResult> {
  if (language === 'javascript') {
    return runJsTestsSync(quickjs, code, testsCode, constraints)
  }
  if (language === 'lean') {
    const { file, testsStart } = buildTestFile(code, testsCode)
    return withConstraints(parseTestResults(await runLeanCached(file, 30_000, undefined, files), testsCode, testsStart), code, constraints)
  }
  useExtraFiles(files)
  pyodide.FS.writeFile('main.py', code)
  pyodide.FS.writeFile('tests.py', testsCode)
  pyodide.FS.writeFile('constraints.json', JSON.stringify(constraints ?? {}))
  const json = await pyodide.runPythonAsync(`${runTestsScript}\nrun_tests()`)
  return JSON.parse(String(json)) as TestRunResult
}

function recordTrace(language: string, code: string): Trace {
  if (language === 'javascript') {
    return recordJsTrace(quickjs, code, '', null)
  }
  pyodide.FS.writeFile('main.py', code)
  const reports: string[] = []
  pyodide.globals.get('record')((json: string) => reports.push(json), undefined)
  expect(reports).toHaveLength(1)
  return JSON.parse(reports[0]!) as Trace
}

/** Lean has no print loop: the output of a file is what each #eval shows, one per line. */
async function programOutput(language: string, code: string): Promise<string> {
  if (language !== 'lean') return captureProgramOutput(language, code)
  const result = await runLeanCached(code, 30_000)
  const problems = result.messages.filter((message) => message.severity !== 'information' && !isPropertyReport(message))
  if (result.status !== 'done' || problems.length > 0) {
    throw new Error(`${result.status}: ${problems.map((message) => message.text).join('\n')}`)
  }
  return result.messages.map((message) => `${message.text.replace(/^\n|\n$/g, '')}\n`).join('')
}

function captureProgramOutput(language: string, code: string): string {
  if (language === 'javascript') {
    let captured = ''
    const res = runJsProgramSync(quickjs, code, {
      timeoutMs: 3_000,
      onOutput: (chunk) => {
        captured += chunk
      }
    })
    if (res.error) {
      throw new Error(formatJsErrorMessage(res.error))
    }
    return captured
  }
  // The same name as in the app: it appears in error messages and pytest reports.
  pyodide.FS.writeFile('main.py', code)
  const script = [
    'import io, sys, types',
    '_buf = io.StringIO()',
    '_saved = sys.stdout, sys.modules["__main__"]',
    '_mod = types.ModuleType("__main__")',
    '_mod.__file__ = "main.py"',
    // pytest.main() imports main.py again and must not find the program from before.
    'sys.modules.pop("main", None)',
    'sys.dont_write_bytecode = True',
    'sys.stdout, sys.modules["__main__"] = _buf, _mod',
    'try:',
    '    with open("main.py", "rb") as _f:',
    '        exec(compile(_f.read(), "main.py", "exec"), _mod.__dict__)',
    'finally:',
    '    sys.stdout, sys.modules["__main__"] = _saved',
    '_buf.getvalue()'
  ].join('\n')
  return String(pyodide.runPython(script))
}

async function lintCode(language: string, code: string): Promise<unknown[]> {
  if (language === 'javascript') return lintJavaScript(code)
  if (language === 'lean') {
    // A counter-example that a lesson shows on purpose is output, not a mistake in the code.
    const result = await runLeanCached(code, 30_000)
    return lintIssues(code, { ...result, messages: result.messages.filter((message) => !isPropertyReport(message)) })
  }
  return ruff.check(code)
}

function expectedLanguageVersion(language: string): string {
  if (language === 'lean') return LEAN_VERSION
  return language === 'javascript' ? 'ES2023' : '3.14'
}

function extractCodeFences(
  markdown: string,
  language: string
): { code: string; expectedOutput?: string }[] {
  const tag = language === 'javascript' ? '(?:js|javascript)' : language === 'lean' ? 'lean' : 'python'
  const regex = new RegExp(
    `\`\`\`${tag}\\r?\\n([\\s\\S]*?)\`\`\`(?:\\s*Output:\\s*\`\`\`text\\r?\\n([\\s\\S]*?)\`\`\`)?`,
    'g'
  )
  const blocks: { code: string; expectedOutput?: string }[] = []
  for (const match of markdown.matchAll(regex)) {
    blocks.push({ code: match[1]!, expectedOutput: match[2] })
  }
  return blocks
}

describe('content verification', () => {
  test('discovers all 5 beginner path topics with complete phases and >= 25 exercises', () => {
    expect(EXERCISES.length).toBeGreaterThanOrEqual(25)
    expect(TOPICS.length).toBeGreaterThanOrEqual(5)
    const pathTopics = getPathTopics('python', 'complete-beginner')
    expect(pathTopics.map((topic) => topic.folder)).toEqual([
      'variables',
      'conditions',
      'loops',
      'functions',
      'lists'
    ])
    expect(pathTopics[0]!.understand.length).toBeGreaterThanOrEqual(2)
    for (const topic of pathTopics) {
      expect(topic.understand.length).toBeGreaterThanOrEqual(1)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
    }
  })

  test('discovers all 5 learn-syntax topics, 40 flashcards across 3 decks, intermediate recursion, and placement pack', () => {
    const syntaxTopics = getPathTopics('python', 'learn-syntax').filter((topic) => topic.area === 'python')
    expect(syntaxTopics.map((topic) => topic.folder)).toEqual([
      'syntax-basics',
      'syntax-control-flow',
      'syntax-functions',
      'syntax-collections',
      'syntax-pitfalls'
    ])
    for (const topic of syntaxTopics) {
      expect(topic.understand.length).toBeGreaterThanOrEqual(1)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
      expect(topic.helpLink).toBeDefined()
      expect(findLessonById(topic.helpLink!.itemId)).toBeDefined()
    }

    const pythonDecks = getArea('python')?.cardDecks ?? []
    expect(pythonDecks).toHaveLength(3)
    for (const deck of pythonDecks) {
      expect(deck.i18n.en?.title.trim().length).toBeGreaterThan(0)
      expect(deck.i18n.en?.summary.trim().length).toBeGreaterThan(0)
    }

    expect(CARDS.length).toBeGreaterThanOrEqual(40)
    expect(getDeckCards('python', 'basics').length).toBeGreaterThanOrEqual(12)
    expect(getDeckCards('python', 'idioms').length).toBeGreaterThanOrEqual(12)
    expect(getDeckCards('python', 'classics').length).toBeGreaterThanOrEqual(12)

    const intermediateTopics = getPathTopics('intermediate', 'intermediate')
    expect(intermediateTopics.map((topic) => topic.folder)).toEqual([
      'recursion',
      'hashmaps',
      'stacks-queues',
      'trees',
      'sorting-searching',
      'graphs',
      'strategies',
      'dynamic-programming'
    ])
    const recursion = intermediateTopics[0]!
    expect(recursion.understand[0]?.concept).toBe(true)
    expect(recursion.understand[1]?.helpLink?.itemId).toBe(recursion.understand[0]!.id)
    expect(recursion.predict.length).toBeGreaterThanOrEqual(2)
    expect(recursion.write.length).toBeGreaterThanOrEqual(3)
    expect(recursion.write.some((ex) => ex.task === 'fix')).toBe(true)
    expect(recursion.prove.length).toBeGreaterThanOrEqual(2)
    const conceptTrace = recordTrace(recursion.understand[0]!.language, recursion.understand[0]!.demoCode)
    expect(Math.max(...conceptTrace.steps.map((step) => step.stack.length))).toBeGreaterThanOrEqual(4)
  })

  test('every Intermediate language links to one shared concept lesson, and the path follows the language', () => {
    const concept = 'intermediate/hashmaps/00-concept'
    const conceptIds = (pathId: string) =>
      getPathTopics('intermediate', pathId).map((topic) => topic.understand[0]!.id)
    expect(conceptIds('intermediate-javascript')).toEqual(conceptIds('intermediate'))
    for (const pathId of ['intermediate', 'intermediate-javascript']) {
      const topics = getPathTopics('intermediate', pathId)
      expect(new Set(topics.map((topic) => topic.language)).size).toBe(1)
      for (const topic of topics) {
        expect(topic.understand[0]!.concept).toBe(true)
        for (const item of [...topic.understand.slice(1), ...topic.predict, ...topic.write, ...topic.prove]) {
          expect(item.helpLink?.itemId, item.id).toBe(topic.understand[0]!.id)
          expect(item.language, item.id).toBe(topic.language)
        }
      }
      const hashmaps = topics.find((topic) => topic.understand[0]!.id === concept)!
      expect(findTopicByItemId(concept, topics)?.topic).toBe(hashmaps)
      expect(intermediatePathFrom('intermediate', pathId)).toBe(pathId)
    }
    // Learn Syntax of each language shows the same topics in its own language.
    for (const areaId of ['python', 'javascript']) {
      for (const conceptId of [concept, 'intermediate/stacks-queues/00-concept']) {
        const topic = getPathTopics(areaId, 'learn-syntax').find((item) => item.understand[0]!.id === conceptId)
        expect(topic?.language).toBe(areaId)
        expect(getPathTopics('intermediate', intermediatePathFrom(areaId))).toContain(topic)
      }
    }
    expect(intermediatePathFrom('python')).toBe('intermediate')
    expect(intermediatePathFrom('javascript', 'learn-syntax')).toBe('intermediate-javascript')
    expect(intermediatePathFrom('unknown')).toBe('intermediate')
  })

  test('discovers all JavaScript paths, 24 flashcards across 3 decks, and placement pack', () => {
    const jsArea = getArea('javascript')
    expect(jsArea).toBeDefined()
    expect(Object.keys(jsArea!.paths)).not.toContain('complete-beginner')

    const syntaxTopics = getPathTopics('javascript', 'learn-syntax').filter((topic) => topic.area === 'javascript')
    expect(syntaxTopics.map((topic) => topic.folder)).toEqual([
      'syntax-basics',
      'syntax-control-flow',
      'syntax-functions',
      'syntax-collections',
      'syntax-pitfalls'
    ])
    for (const topic of syntaxTopics) {
      expect(topic.understand.length).toBeGreaterThanOrEqual(1)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
      expect(topic.helpLink).toBeDefined()
      expect(findLessonById(topic.helpLink!.itemId)).toBeDefined()
    }

    const keepTopics = getPathTopics('javascript', 'keep-learning')
    expect(keepTopics.map((topic) => topic.folder)).toEqual([
      'kl-arrays-iterables',
      'kl-objects-maps-sets',
      'kl-errors-json',
      'trees-javascript',
      'sorting-searching-javascript',
      'graphs-javascript',
      'strategies-javascript',
      'dynamic-programming-javascript'
    ])
    const pillars = jsArea?.topicPillars ?? []
    expect(pillars.map((pillar) => pillar.id)).toEqual(['stdlib', 'patterns', 'structures'])

    const allTopicIds = new Set(TOPICS.map((topic) => topic.id))
    for (const topic of keepTopics) {
      expect(topic.understand.length).toBeGreaterThanOrEqual(1)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
      for (const prereq of topic.prerequisites ?? []) {
        expect(allTopicIds.has(prereq)).toBe(true)
      }
    }

    const jsDecks = jsArea?.cardDecks ?? []
    expect(jsDecks).toHaveLength(3)
    expect(getAreaCards('javascript').length).toBeGreaterThanOrEqual(24)
    expect(getDeckCards('javascript', 'basics').length).toBeGreaterThanOrEqual(8)
    expect(getDeckCards('javascript', 'idioms').length).toBeGreaterThanOrEqual(8)
    expect(getDeckCards('javascript', 'classics').length).toBeGreaterThanOrEqual(8)
  })

  test('discovers all Keep Learning topics across all pillars, valid prerequisites, and cached Pyodide wheels', () => {
    const keepTopics = getPathTopics('python', 'keep-learning')
    expect(keepTopics.map((topic) => topic.folder)).toEqual([
      'kl-collections',
      'kl-dataclasses-errors',
      'kl-text-json-paths',
      'kl-generators-decorators',
      'kl-datetime',
      'kl-numpy',
      'kl-pandas',
      'kl-matplotlib',
      'kl-pytest',
      'kl-pydantic',
      'trees',
      'sorting-searching',
      'graphs',
      'strategies',
      'dynamic-programming'
    ])
    const pillars = getArea('python')?.topicPillars ?? []
    expect(pillars.map((pillar) => pillar.id)).toEqual(['stdlib', 'libraries', 'structures'])

    const allTopicIds = new Set(TOPICS.map((topic) => topic.id))
    for (const topic of keepTopics) {
      expect(pillars.some((pillar) => pillar.id === topic.pillar)).toBe(true)
      expect(topic.understand.length).toBeGreaterThanOrEqual(1)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
      for (const prereq of topic.prerequisites ?? []) {
        expect(allTopicIds.has(prereq)).toBe(true)
      }
    }

    const numpyTopic = keepTopics.find((topic) => topic.folder === 'kl-numpy')!
    const pandasTopic = keepTopics.find((topic) => topic.folder === 'kl-pandas')!
    expect(numpyTopic.packages).toEqual(['numpy'])
    expect(pandasTopic.packages).toEqual(['pandas'])
    expect(pandasTopic.prerequisites).toEqual(['python/kl-numpy'])

    const required = collectRequiredPackages(process.cwd())
    expect(required).toEqual(['matplotlib', 'numpy', 'pandas', 'pydantic', 'pytest', 'scikit-learn'])
    const wheels = resolvePyodideWheels(process.cwd(), required)
    expect(wheels.length).toBeGreaterThanOrEqual(5)
    for (const wheel of wheels) {
      expect(existsSync(join(process.cwd(), PYODIDE_CACHE_DIR, wheel.file_name))).toBe(true)
    }
  })

  test('discovers the machine learning topics of Advanced', () => {
    const topics = getPathTopics('advanced', 'machine-learning')
    expect(topics.map((topic) => topic.folder)).toEqual([
      'ml-regression',
      'ml-classification',
      'ml-overfitting',
      'ml-prepare-data'
    ])
    const allTopicIds = new Set(TOPICS.map((topic) => topic.id))
    for (const topic of topics) {
      expect(topic.understand.length).toBeGreaterThanOrEqual(1)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
      for (const prereq of topic.prerequisites ?? []) expect(allTopicIds.has(prereq), prereq).toBe(true)
    }
  })

  test('discovers the Maths paths, whose topics Machine Learning recommends first', () => {
    expect(getPathTopics('maths', 'maths-introduction').map((topic) => topic.folder)).toEqual(['vectors', 'matrices', 'functions-lines'])
    expect(getPathTopics('maths', 'ml-maths').map((topic) => topic.folder)).toEqual(['mean-spread', 'distance-similarity', 'change-gradient'])
    const allTopicIds = new Set(TOPICS.map((topic) => topic.id))
    for (const topic of [...getPathTopics('maths', 'maths-introduction'), ...getPathTopics('maths', 'ml-maths')]) {
      expect(topic.understand.length).toBeGreaterThanOrEqual(1)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
      for (const prereq of topic.prerequisites ?? []) expect(allTopicIds.has(prereq), prereq).toBe(true)
    }
    const recommended = getPathTopics('advanced', 'machine-learning').flatMap((topic) => topic.prerequisites ?? [])
    expect(recommended.filter((id) => id.startsWith('maths/'))).toEqual(
      expect.arrayContaining(['maths/functions-lines', 'maths/mean-spread', 'maths/distance-similarity', 'maths/change-gradient'])
    )
  })

  test('discovers the Lean path in the order of the course, each topic complete', () => {
    const topics = getPathTopics('lean', 'functional-programming')
    expect(topics.map((topic) => topic.folder)).toEqual([
      'fp-getting-started',
      'fp-data',
      'fp-recursion',
      'fp-higher-order',
      'fp-lambda-calculus',
      'fp-interpreter',
      'fp-accumulators',
      'fp-specification',
      'fp-modularity',
      'fp-monads',
      'fp-monad-transformers',
      'fp-concurrency'
    ])
    for (const topic of topics) {
      expect(topic.language).toBe('lean')
      expect(topic.understand.length).toBeGreaterThanOrEqual(2)
      expect(topic.predict.length).toBeGreaterThanOrEqual(2)
      expect(topic.write.length).toBeGreaterThanOrEqual(3)
      expect(topic.write.some((ex) => ex.task === 'fix')).toBe(true)
      expect(topic.prove.length).toBeGreaterThanOrEqual(2)
    }
  })

  test('every puzzle is a single task: complete, with a difficulty, and in no path', () => {
    for (const areaId of ['python', 'javascript', 'lean']) {
      const puzzles = getAreaPuzzles(areaId)
      expect(puzzles.length).toBeGreaterThanOrEqual(10)
      expect(new Set(puzzles.map((puzzle) => puzzle.difficulty)).size).toBe(3)
      expect(new Set(puzzles.map((puzzle) => puzzle.i18n.en!.title)).size).toBe(puzzles.length)
      for (const puzzle of puzzles) {
        expect(getAreaPuzzles(areaId, { category: puzzle.category, difficulty: puzzle.difficulty })).toContain(puzzle)
        expect(TOPICS.some((topic) => [...topic.write, ...topic.prove].some((item) => item.id === puzzle.id)), puzzle.id).toBe(false)
      }
    }
  })

  test('discovers six Lean card decks of five', () => {
    const decks = getArea('lean')?.cardDecks ?? []
    expect(decks.map((deck) => deck.id)).toEqual(['basics', 'data', 'recursion', 'higher-order', 'accumulators', 'classes-monads'])
    for (const deck of decks) expect(getDeckCards('lean', deck.id)).toHaveLength(5)
    expect(getAreaCards('lean')).toHaveLength(30)
  })

  test('verifies placement packs across languages', async () => {
    for (const areaId of ['python', 'javascript']) {
      const pack = getPlacementPack(areaId)
      expect(pack).toBeDefined()
      expect(pack!.tasks.length).toBeGreaterThanOrEqual(10)
      for (const task of pack!.tasks) {
        expect(resolveLanguageVersion(task)).toBe(expectedLanguageVersion(pack!.language))
        expect(['draft', 'reviewed']).toContain(task.status)
        expect(task.sources.length).toBeGreaterThan(0)
        if (task.kind === 'predict') {
          expect(await lintCode(pack!.language, task.code)).toEqual([])
          const actual = captureProgramOutput(pack!.language, task.code)
          expect(sameOutputText(actual, task.expectedOutput)).toBe(true)
        } else {
          expect(await lintCode(pack!.language, task.solutionCode)).toEqual([])
          const passResult = await runWithCode(pack!.language, task.solutionCode, task.testsCode)
          expect(passResult.passed, task.id).toBe(true)
          const failResult = await runWithCode(pack!.language, task.starterCode, task.testsCode)
          expect(failResult.passed, task.id).toBe(false)
        }
      }
    }
  })

  // Lean runs as its own process, so its checks can run side by side. A run with Plausible takes several seconds.
  const describeFor = (language: string) => (name: string, body: () => void) =>
    language === 'lean' ? describe.concurrent(name, { timeout: 180_000 }, body) : describe(name, body)
  // The first run with Plausible compiles the package, which must not count against a single test.
  beforeAll(() => runLean('import Plausible\n', 60_000), 300_000)

  for (const lesson of LESSONS) {
    describeFor(lesson.language)(`lesson: ${lesson.id}`, () => {
      test('has valid metadata, clean demo code, valid step notes, and runnable markdown examples', async () => {
        if (lesson.language === 'python') await ensurePackages(lesson.packages)
        expect(lesson.i18n.en?.title.trim().length).toBeGreaterThan(0)
        expect(lesson.i18n.en?.term.trim().length).toBeGreaterThan(0)
        expect(lesson.i18n.en?.termSummary.trim().length).toBeGreaterThan(0)
        expect(lesson.i18n.en?.tryPrompt.trim().length).toBeGreaterThan(0)
        expect(lesson.markdownByLocale.en?.trim().length).toBeGreaterThan(0)
        expect(Number.isInteger(lesson.contentVersion) && (lesson.contentVersion ?? 0) >= 1).toBe(true)
        if (lesson.i18n.en?.updatedNote !== undefined) {
          expect(lesson.i18n.en.updatedNote.trim().length).toBeGreaterThan(0)
        }
        expect(resolveLanguageVersion(lesson)).toBe(expectedLanguageVersion(lesson.language))
        expect(['draft', 'reviewed']).toContain(lesson.status)
        expect(lesson.sources.length).toBeGreaterThan(0)
        for (const source of lesson.sources) {
          expect(source).toMatch(/^https:\/\//)
        }

        expect(await lintCode(lesson.language, lesson.demoCode)).toEqual([])
        if (lesson.language === 'lean') {
          // No step view for Lean, so there is nothing to attach notes to.
          expect(lesson.i18n.en!.stepNotes).toEqual({})
          await programOutput(lesson.language, lesson.demoCode)
        } else {
          const trace = recordTrace(lesson.language, lesson.demoCode)
          expect(trace.error).toBeUndefined()
          expect(trace.truncated).toBe(false)
          expect(trace.steps.length).toBeGreaterThanOrEqual(2)
        }

        const totalLines = lesson.demoCode.trimEnd().split(/\r?\n/).length
        for (const lineKey of Object.keys(lesson.i18n.en!.stepNotes)) {
          const line = Number(lineKey)
          expect(Number.isInteger(line)).toBe(true)
          expect(line).toBeGreaterThanOrEqual(1)
          expect(line).toBeLessThanOrEqual(totalLines)
        }

        for (const block of extractCodeFences(lesson.markdownByLocale.en!, lesson.language)) {
          expect(await lintCode(lesson.language, block.code)).toEqual([])
          const actual = await programOutput(lesson.language, block.code)
          if (block.expectedOutput !== undefined) {
            expect(sameOutputText(actual, block.expectedOutput), `${block.code}\n---\n${actual}`).toBe(true)
          }
        }
      })
    })
  }

  for (const predict of PREDICTS) {
    describeFor(predict.language)(`predict: ${predict.id}`, () => {
      test('has valid metadata, clean code, matching expectedOutput, and clean trace', async () => {
        if (predict.language === 'python') await ensurePackages(predict.packages)
        expect(predict.i18n.en?.title.trim().length).toBeGreaterThan(0)
        expect(predict.i18n.en?.explanation.trim().length).toBeGreaterThan(0)
        expect(predict.promptMarkdownByLocale.en?.trim().length).toBeGreaterThan(0)
        expect(Number.isInteger(predict.contentVersion) && (predict.contentVersion ?? 0) >= 1).toBe(true)
        if (predict.i18n.en?.updatedNote !== undefined) {
          expect(predict.i18n.en.updatedNote.trim().length).toBeGreaterThan(0)
        }
        expect(resolveLanguageVersion(predict)).toBe(expectedLanguageVersion(predict.language))
        expect(['draft', 'reviewed']).toContain(predict.status)
        expect(predict.sources.length).toBeGreaterThan(0)
        for (const source of predict.sources) {
          expect(source).toMatch(/^https:\/\//)
        }

        expect(await lintCode(predict.language, predict.code)).toEqual([])
        const actual = await programOutput(predict.language, predict.code)
        expect(sameOutputText(actual, predict.expectedOutput), actual).toBe(true)
        if (predict.language === 'lean') return

        const trace = recordTrace(predict.language, predict.code)
        expect(trace.error).toBeUndefined()
        expect(trace.truncated).toBe(false)
        expect(trace.steps.length).toBeGreaterThanOrEqual(2)
      })
    })
  }

  for (const exercise of EXERCISES) {
    describeFor(exercise.language)(exercise.id, () => {
      test('has valid English metadata, markdown, and official sources', () => {
        expect(exercise.i18n.en?.topic.trim().length).toBeGreaterThan(0)
        expect(exercise.i18n.en?.title.trim().length).toBeGreaterThan(0)
        expect(exercise.taskMarkdownByLocale.en?.trim().length).toBeGreaterThan(0)
        expect(Number.isInteger(exercise.contentVersion) && (exercise.contentVersion ?? 0) >= 1).toBe(true)
        if (exercise.i18n.en?.updatedNote !== undefined) {
          expect(exercise.i18n.en.updatedNote.trim().length).toBeGreaterThan(0)
        }
        expect(resolveLanguageVersion(exercise)).toBe(expectedLanguageVersion(exercise.language))
        expect(['draft', 'reviewed']).toContain(exercise.status)
        expect(exercise.sources.length).toBeGreaterThan(0)
        for (const source of exercise.sources) {
          expect(source).toMatch(/^https:\/\//)
        }
      })

      test('solution passes all tests and returns actual and expected values for every case', async () => {
        if (exercise.language === 'python') await ensurePackages(exercise.packages)
        const result = await runWithCode(
          exercise.language,
          exercise.solutionCode,
          exercise.testsCode,
          exercise.constraints,
          exercise.solutionFiles
        )
        expect(result.error).toBeUndefined()
        expect(result.passed).toBe(true)
        expect(result.cases.length).toBeGreaterThan(0)
        for (const testCase of result.cases) {
          expect(testCase.passed).toBe(true)
          expect(testCase.expected).toBeDefined()
          expect(testCase.actual).toBeDefined()
          if (testCase.output) {
            expect(sameOutputText(testCase.actual!, testCase.expected!)).toBe(true)
          } else {
            expect(testCase.actual).toBe(testCase.expected)
          }
        }
      })

      test('alternative solutions pass all tests', async () => {
        if (exercise.language === 'python') await ensurePackages(exercise.packages)
        expect(exercise.alternatives.length).toBeGreaterThanOrEqual(2)
        for (const code of exercise.alternatives) {
          expect(
            (await runWithCode(exercise.language, code, exercise.testsCode, exercise.constraints, exercise.solutionFiles))
              .passed,
            code
          ).toBe(true)
        }
      })

      test('starter code fails tests', async () => {
        if (exercise.language === 'python') await ensurePackages(exercise.packages)
        const result = await runWithCode(
          exercise.language,
          exercise.starterCode,
          exercise.testsCode,
          exercise.constraints,
          exercise.starterFiles
        )
        expect(result.passed).toBe(false)
        expect(result.cases.length).toBeGreaterThan(0)
        expect(result.cases.some((c) => !c.passed)).toBe(true)
        if (exercise.kind === 'puzzle' && exercise.task === 'fix') {
          expect(result.cases.some((c) => c.passed)).toBe(true)
        }
        if (exercise.task !== 'fix') {
          expect(
            result.cases.every(
              (c) =>
                !c.passed ||
                (exercise.form === 'program' && c.expected === '') ||
                (exercise.form !== 'program' &&
                  c.expected === (exercise.language === 'javascript' ? 'undefined' : 'None'))
            )
          ).toBe(true)
        }
      })

      test('common mistakes fail tests', async () => {
        if (exercise.language === 'python') await ensurePackages(exercise.packages)
        expect(exercise.commonMistakes.length).toBeGreaterThan(0)
        for (const mistake of exercise.commonMistakes) {
          expect(mistake.note?.line ?? 1, mistake.label).toBeLessThanOrEqual(mistake.code.trimEnd().split('\n').length)
          const result = await runWithCode(
            exercise.language,
            mistake.code,
            exercise.testsCode,
            exercise.constraints,
            exercise.solutionFiles
          )
          expect(result.passed, `Mistake "${mistake.label}" should fail`).toBe(false)
        }
      })

      test('inputs name the parameters, with a type the example fits', async () => {
        const inputs = exercise.inputs ?? []
        // The function of the task: the first call in the first example that the starter defines at the top.
        const calls = [...(exercise.examples[0]?.expression ?? '').matchAll(/([A-Za-z_]\w*)\s*\(/g)].map((m) => m[1]!)
        const name =
          calls.find((call) =>
            new RegExp(`^(?:def|function\\*?|const|let)\\s+${call}\\b`, 'm').test(exercise.starterCode)
          ) ?? ''
        if (exercise.language === 'lean') return
        if (exercise.form === 'program') {
          // A program reads text: input() and readline() give a string, whatever the person types.
          expect(inputs.length, 'a program that reads lines needs inputs').toBeGreaterThan(0)
          for (const input of inputs) {
            expect(input.type, input.name).toBe(exercise.language === 'python' ? 'str' : 'string')
            expect(input.example, input.name).toMatch(/^"[^"]*"$/)
          }
          return
        }
        if (exercise.language === 'python') {
          await ensurePackages(exercise.packages)
          useExtraFiles(exercise.solutionFiles)
          const problems = pyodide.globals.get('input_problems')(
            exercise.solutionCode,
            exercise.starterCode,
            exercise.testsCode,
            name,
            JSON.stringify(inputs)
          ) as string
          expect((JSON.parse(problems) as string[]).join('\n')).toBe('')
          return
        }
        const params = javascriptParams(exercise.starterCode, name)
        if (params === undefined) return
        if (params.length > 0) expect(inputs.length, 'the function has parameters, but inputs is missing').toBeGreaterThan(0)
        expect(inputs.map((input) => input.name)).toEqual(params)
        for (const input of inputs) {
          const value = new Function(`${exercise.solutionCode}\nreturn (${input.example})`)() as unknown
          expect(matchesTsType(value, input.type), `${input.name}: ${input.example} is not a ${input.type}`).toBe(true)
        }
        expect(javascriptCallProblems(exercise.solutionCode, exercise.testsCode, name, inputs).join('\n')).toBe('')
      })

      test('examples match solution output', async () => {
        if (exercise.language === 'python') await ensurePackages(exercise.packages)
        if (exercise.language === 'lean') {
          const result = await runWithCode(exercise.language, exercise.solutionCode, exercise.testsCode, exercise.constraints, exercise.solutionFiles)
          for (const example of exercise.examples) {
            const matched = result.cases.find((c) => c.name === example.expression)
            expect(matched?.passed, `Missing or failing test case ${example.expression}`).toBe(true)
            expect(matched?.actual).toBe(example.expected)
          }
        } else if (exercise.language === 'javascript') {
          const result = await runWithCode(
            exercise.language,
            exercise.solutionCode,
            exercise.testsCode,
            exercise.constraints,
            exercise.solutionFiles
          )
          const caseByName = new Map(result.cases.map((c) => [c.name, c]))
          for (const example of exercise.examples) {
            const matched = caseByName.get(example.expression)
            expect(matched?.passed, `Missing or failing test case ${example.expression}`).toBe(true)
            if (exercise.form === 'program') {
              expect(sameOutputText(matched?.actual ?? '', example.expected)).toBe(true)
            } else {
              const actual = evalJsExpression(quickjs, exercise.solutionCode, example.expression)
              expect(actual).toBe(example.expected)
            }
          }
        } else if (exercise.form === 'program') {
          const result = await runWithCode(
            exercise.language,
            exercise.solutionCode,
            exercise.testsCode,
            exercise.constraints,
            exercise.solutionFiles
          )
          for (const example of exercise.examples) {
            expect(exercise.testsCode).toContain(`case(${JSON.stringify(example.expression)},`)
            const matched = result.cases.find((c) => c.name === example.expression)
            expect(matched?.passed).toBe(true)
            expect(sameOutputText(matched?.actual ?? '', example.expected)).toBe(true)
          }
        } else {
          useExtraFiles(exercise.solutionFiles)
          pyodide.FS.writeFile('solution_check.py', exercise.solutionCode)
          // The step view starts an example by the name of its test case.
          for (const example of exercise.examples) {
            expect(exercise.testsCode).toContain(`case(${JSON.stringify(example.expression)},`)
            const script = [
              'ns = {}',
              'with open("solution_check.py", "rb") as f:',
              '    exec(compile(f.read(), "solution_check.py", "exec"), ns)',
              `repr(eval(${JSON.stringify(example.expression)}, ns))`
            ].join('\n')
            const actual = await pyodide.runPythonAsync(script)
            expect(String(actual)).toBe(example.expected)
          }
        }
      })
    })
  }
})

describe('formulas in the content', () => {
  const files = readdirSync('content', { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.md') || file.endsWith('.json'))
    .map((file) => join('content', file))
  // Texts in JSON files, such as step notes and hints, are shown with the same inline rules. They are all under i18n; code is not.
  const textsOf = (value: unknown): string[] =>
    typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(textsOf) : []
  const shownTexts = (value: unknown): string[] =>
    value && typeof value === 'object'
      ? Object.entries(value).flatMap(([key, inner]) => (key === 'i18n' ? textsOf(inner) : shownTexts(inner)))
      : []

  test('all render without an error', () => {
    let count = 0
    for (const file of files) {
      const text = readFileSync(file, 'utf8')
      const texts = file.endsWith('.md') ? [text] : shownTexts(JSON.parse(text))
      // In JSON, \frac, \theta or \nabla with a single backslash silently turn into a control character.
      if (file.endsWith('.json')) for (const part of texts) expect(part, `${file}: control character in ${JSON.stringify(part)}`).not.toMatch(/[\u0000-\u001f]/)
      // Labels inside the SVG of a figure are plain text, a formula there would show its dollar signs.
      for (const [, body] of file.endsWith('.md') ? text.replace(/\r\n/g, '\n').matchAll(/```figure\n([\s\S]*?)```/g) : []) {
        const { shown, plain } = figureTexts(JSON.parse(body!))
        for (const part of plain) expect(part, `${file}: formula in a figure label`).not.toMatch(INLINE_MATH)
        // Figures are JSON too, with the same trap for single backslashes.
        for (const part of [...shown, ...plain]) expect(part, `${file}: control character in ${JSON.stringify(part)}`).not.toMatch(/[\u0000-\u001f]/)
      }
      for (const { tex, display } of texts.flatMap(findMath)) {
        count++
        expect(() => katex.renderToString(tex, { displayMode: display, throwOnError: true }), `${file}: ${tex}`).not.toThrow()
      }
    }
    expect(count).toBeGreaterThan(0)
  })

  test('are found inside text, but not in code or in prices', () => {
    expect(findMath('The length is $\\sqrt{x^2 + y^2}$, not `$x$`.\n\n```math\na \\cdot b\n```\n\nIt costs $5 and $6.')).toEqual([
      { tex: 'a \\cdot b', display: true },
      { tex: '\\sqrt{x^2 + y^2}', display: false }
    ])
  })

  test('are also found in Windows line endings and in the captions of figures, but not in their SVG labels', () => {
    const figure = { type: 'cells', alt: '$a$', caption: 'Sum $s$', rows: [{ label: '$r$', items: ['$i$'], note: '$n$' }] }
    expect(findMath('```math\r\na\r\n```\r\n\r\n```figure\r\n' + JSON.stringify(figure) + '\r\n```').map(({ tex }) => tex)).toEqual(['a', 's', 'r', 'n'])
    expect(figureTexts(figure).plain).toEqual(['cells', '$a$', '$i$'])
  })
})

describe('what the test runners accept', () => {
  const FACT_PY = 'def run(mod, case):\n    case("fact(4)", lambda: mod.fact(4), 24)\n'
  const FACT_JS = 'function run(mod, testCase) { testCase("fact(4)", () => mod.fact(4), 24); }'
  const passes = async (language: string, code: string, testsCode: string, constraints?: ExerciseConstraints) =>
    (await runWithCode(language, code, testsCode, constraints)).passed

  test.each([
    ['python', true, 'def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\n'],
    ['python', true, 'def fact(n):\n    return helper(n, 1)\n\ndef helper(n, r):\n    return r if n <= 1 else helper(n - 1, n * r)\n'],
    ['python', true, 'def fact(n):\n    return 1 if n <= 1 else step(n)\n\ndef step(n):\n    return n * fact(n - 1)\n'],
    ['python', true, 'def fact(n):\n    def go(i):\n        return 1 if i <= 1 else i * go(i - 1)\n    return go(n)\n'],
    ['python', true, 'fact = lambda n: 1 if n <= 1 else n * fact(n - 1)\n'],
    ['python', false, 'import math\nfact = lambda n: math.prod(range(1, n + 1))\n'],
    ['python', false, 'def fact(n):\n    return loop(n)\n\ndef loop(n):\n    r = 1\n    for i in range(1, n + 1):\n        r *= i\n    return r\n\ndef unused(n):\n    return unused(n)\n'],
    ['javascript', true, 'const helper = (n, r) => (n <= 1 ? r : helper(n - 1, n * r));\nfunction fact(n) { return helper(n, 1); }'],
    ['javascript', true, 'function fact(n) { return n <= 1 ? 1 : step(n); }\nfunction step(n) { return n * fact(n - 1); }'],
    ['javascript', true, 'const fact = function go(n) { return n <= 1 ? 1 : n * go(n - 1); };'],
    ['javascript', false, 'function loop(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }\nfunction fact(n) { return loop(n); }']
  ])('recursion in %s counts: %s (%#)', async (language, expected, code) => {
    const tests = language === 'python' ? FACT_PY : FACT_JS
    expect(await passes(language, code, tests)).toBe(true)
    expect(await passes(language, code, tests, { requireRecursion: 'fact' })).toBe(expected)
  })

  test('True is not 1, also inside of lists and dicts', async () => {
    const tests = 'def run(mod, case):\n    case("f()", lambda: mod.f(), {"a": [True, (0, 1.0)]})\n'
    expect(await passes('python', 'def f():\n    return {"a": [True, (0, 1)]}\n', tests)).toBe(true)
    expect(await passes('python', 'def f():\n    return {"a": [1, (0, 1)]}\n', tests)).toBe(false)
    expect(await passes('python', 'def f():\n    return {"a": [True, (False, 1)]}\n', tests)).toBe(false)
    const inKeys = 'def run(mod, case):\n    case("f()", lambda: mod.f(), [{True: "a"}, {0}])\n'
    expect(await passes('python', 'def f():\n    return [{True: "a"}, {0}]\n', inKeys)).toBe(true)
    expect(await passes('python', 'def f():\n    return [{1: "a"}, {0}]\n', inKeys)).toBe(false)
    expect(await passes('python', 'def f():\n    return [{True: "a"}, {False}]\n', inKeys)).toBe(false)
    await ensurePackages(['numpy'])
    expect(await passes('python', 'import numpy as np\n\ndef f():\n    return {"a": [np.True_, (0, 1)]}\n', tests)).toBe(true)
  })

  test('forbidden imports are found in every form', async () => {
    await ensurePackages(['scikit-learn'])
    const tests = 'def run(mod, case):\n    case("f()", lambda: mod.f(), 1)\n'
    const allowed = (line: string, name: string) => passes('python', `${line}\n\ndef f():\n    return 1\n`, tests, { forbiddenImports: [name] })
    expect(await allowed('import sklearn.metrics as m', 'sklearn')).toBe(false)
    expect(await allowed('from sklearn.metrics import r2_score', 'sklearn')).toBe(false)
    expect(await allowed('from sklearn import metrics', 'sklearn.metrics')).toBe(false)
    expect(await allowed('from sklearn import linear_model', 'sklearn.metrics')).toBe(true)
    expect(await allowed('import statistics', 'sklearn')).toBe(true)
  })

  // Right results, but against a demand of the task that only the tests can enforce.
  test.each([
    ['javascript/pz-arrays-strings/06-exam-merge-intervals', (code: string) => code.replace('.map(([s, e]) => [s, e])', '')],
    ['javascript/pz-arrays-strings/06-exam-merge-intervals', (code: string) => code.replace('.map(([s, e]) => [s, e])', '.slice()')],
    ['javascript/pz-logic-state/04-assign-cookies', (code: string) => code.replace('[...needs]', 'needs')],
    ['javascript/pz-logic-state/04-assign-cookies', (code: string) => code.replace('[...sizes]', 'sizes')],
    ['javascript/kl-objects-maps-sets/07-exam-index-by', () => 'function applyDefaults(records, defaults) {\n  return records.map((r) => Object.assign(r, { ...defaults, ...r }));\n}'],
    ['python/kl-collections/05-fix-groupby-unsorted', (code: string) => code.replace('ordered = sorted(records, key=lambda item: item[0])', 'records.sort(key=lambda item: item[0])\n    ordered = records')],
    ['python/kl-collections/06-exam-recent-window', () => 'def recent_window(items, limit):\n    while len(items) > max(limit, 0):\n        items.pop(0)\n    return list(items)\n'],
    ['python/kl-matplotlib/06-exam-highlight-limit', (code: string) => code.replace('label="normal"', 'color="red", label="normal"')],
    ['python/kl-pytest/04-test-leap-years', (code: string) => code.replace(/@pytest[\s\S]*?\n\)\n/, '').replace('(year, expected):\n', '(year=2024, expected=True):\n    assert [is_leap(y) for y in (2023, 1900, 2000)] == [False, False, True]\n')]
  ])('%s rejects a solution that ignores its task (%#)', async (id, change) => {
    const exercise = EXERCISES.find((item) => item.id === id)!
    await ensurePackages(exercise.packages)
    const solution = exercise.solutionCode.replace(/\r\n/g, '\n')
    const code = change(solution)
    expect(code).not.toBe(solution)
    const { cases } = await runWithCode(exercise.language, code, exercise.testsCode, exercise.constraints)
    expect(cases.filter((item) => !item.passed)).toHaveLength(1)
  })

  test('the tests for median may be parametrized', async () => {
    const exercise = EXERCISES.find((item) => item.id === 'python/kl-pytest/07-exam-test-median')!
    await ensurePackages(exercise.packages)
    const code = exercise.solutionCode
      .replace(/\r\n/g, '\n')
      .replace(
        'def test_median():\n    assert median([9, 1, 3]) == 3\n    assert median([4, 1, 3, 2]) == 2.5\n',
        '@pytest.mark.parametrize("values, expected", [([9, 1, 3], 3), ([4, 1, 3, 2], 2.5)])\ndef test_median(values, expected):\n    assert median(values) == expected\n'
      )
    expect(code).toContain('parametrize')
    expect(await passes('python', code, exercise.testsCode)).toBe(true)
  })
})

describe('exercises with several files', () => {
  const multi = EXERCISES.filter((exercise) => exercise.extraFiles.length > 0)

  test('follow the loader rules', () => {
    expect(multi.map((exercise) => exercise.id)).toContain('python/kl-text-json-paths/04b-orders-module')
    for (const exercise of EXERCISES) {
      const names = exercise.extraFiles.map((file) => file.name)
      expect(Object.keys(exercise.starterFiles).sort(), exercise.id).toEqual([...names].sort())
      expect(Object.keys(exercise.solutionFiles).sort(), exercise.id).toEqual([...names].sort())
      for (const { name, readOnly } of exercise.extraFiles) {
        if (readOnly) expect(exercise.solutionFiles[name], `${exercise.id}: ${name}`).toBe(exercise.starterFiles[name])
        // A name of the tests, the solution or the runtime itself would overwrite one of their files.
        expect(name, exercise.id).toMatch(/^[A-Za-z][A-Za-z0-9_]*\.[A-Za-z0-9]+$/)
        expect(name, exercise.id).not.toMatch(/^(main\.|tests\.|solution\.|solution_check\.|coach\.|constraints\.|studylus)/)
      }
    }
    for (const card of CARDS) expect(card.extraFiles, card.id).toEqual([])
  })

  const orders = multi.find((exercise) => exercise.id === 'python/kl-text-json-paths/04b-orders-module')!
  const brokenModule = (body: string) => ({ ...orders.solutionFiles, 'orders.py': body })

  test('a module is the one of the run, not one that an earlier run has imported', async () => {
    const wrong = brokenModule('def load_orders(path):\n    return []\n')
    expect((await runWithCode('python', orders.solutionCode, orders.testsCode, undefined, wrong)).passed).toBe(false)
    expect((await runWithCode('python', orders.solutionCode, orders.testsCode, undefined, orders.solutionFiles)).passed).toBe(true)
    expect((await runWithCode('python', orders.solutionCode, orders.testsCode, undefined, wrong)).passed).toBe(false)
  })

  test('a data file is read from the files of the run', async () => {
    const other = { ...orders.solutionFiles, 'orders.json': '[{"id": 1, "customer": "Zed", "amount": 1}]' }
    const result = await runWithCode('python', orders.solutionCode, orders.testsCode, undefined, other)
    expect(result.cases[0]).toMatchObject({ passed: false, actual: "{'Zed': 1}" })
  })

  test('an error in a module names that file and its line', async () => {
    const files = brokenModule('import json\n\n\ndef load_orders(path):\n    raise ValueError("no")\n')
    const result = await runWithCode('python', orders.solutionCode, orders.testsCode, undefined, files)
    expect(result.cases[0]?.error).toBe('ValueError: no (orders.py line 5)')
    const syntax = await runWithCode('python', orders.solutionCode, orders.testsCode, undefined, brokenModule('def (:\n'))
    expect(syntax.error).toMatch(/^SyntaxError: .* \(orders\.py line 1\)$/)
  })

  test('a constraint also looks into the files of the learner', async () => {
    const files = brokenModule('import json\nfrom pathlib import Path\n\n\ndef load_orders(path):\n    return json.loads(Path(path).read_text())\n')
    const result = await runWithCode('python', orders.solutionCode, orders.testsCode, { forbiddenCalls: ['json.loads'], forbiddenMethods: ['read_text'] }, files)
    const failed = result.cases.filter((item) => !item.passed)
    expect(failed.map((item) => item.actual)).toEqual(['Used .read_text() on line 6 of orders.py'])
  })

  test('a trace follows the calls into a module', () => {
    useExtraFiles(orders.solutionFiles)
    pyodide.FS.writeFile('main.py', orders.solutionCode)
    pyodide.FS.writeFile('tests.py', orders.testsCode)
    const reports: string[] = []
    pyodide.globals.get('record')((json: string) => reports.push(json), 'totals_per_customer()')
    const trace = JSON.parse(reports[0]!) as Trace
    expect(trace.error).toBeUndefined()
    expect(trace.steps.some((step) => step.file === 'orders.py')).toBe(true)
    expect(trace.steps.filter((step) => step.file === undefined).length).toBeGreaterThan(0)
    expect(trace.steps.find((step) => step.file === 'orders.py')!.stack.map((frame) => frame.file)).toEqual([undefined, 'orders.py'])
    expect(trace.steps.at(-1)!.event).not.toBe('end')
    useExtraFiles()
  })
})
