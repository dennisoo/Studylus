import type { Graph } from './graph'
import type { Trace, TraceObject, TraceStep, TraceValue } from './trace'

/** Pictures in lesson and task texts: a ```figure block with one of these as JSON. */
export type Figure = { alt: string; caption?: string } & (
  | { type: 'tree'; trees: FigureTree[] }
  | { type: 'graph'; graphs: FigureGraph[] }
  | { type: 'cells'; rows: FigureRow[] }
  | { type: 'chain'; chains: FigureChain[] }
  | { type: 'stack'; items: { text: string; note?: string; on?: boolean }[] }
  /** An expression rewritten step by step; `mark` is the part that is replaced in the next step. */
  | { type: 'steps'; steps: { text: string; mark?: string; note?: string }[] }
  | { type: 'flow'; yes: string; no: string; steps: { ask: string; then: string; on?: boolean }[]; otherwise?: string }
  | { type: 'lines'; xLabel: string; yLabel: string; lines: FigureLine[] }
  | ({ type: 'points' } & FigurePoints)
)

/**
 * A leaf is just its value. Values must be unique within one tree, because marks refer to them.
 * Text from # on is not shown, so "ways(2)#b" can be a second ways(2).
 */
export type FigureNode = number | string | [number | string, FigureNode | null, FigureNode | null]

export interface FigureTree {
  title?: string
  root: FigureNode
  on?: (number | string)[]
  dim?: (number | string)[]
  labels?: Record<string, string>
}

/** Nodes are placed by themselves, see layoutGraph. The first node is on the left. */
export interface FigureGraph {
  title?: string
  directed?: boolean
  /** From, to, and a text on the line, e.g. its length. */
  edges: [string, string, (number | string)?][]
  /** Nodes without an edge. */
  alone?: string[]
  on?: string[]
  dim?: string[]
  /** Positions in `edges`, from 0. */
  onEdges?: number[]
  labels?: Record<string, string>
}

/** One value per x position, starting at x = 1. A shorter line simply ends earlier. */
export interface FigureLine {
  label: string
  values: number[]
  on?: boolean
}

/** The numbers to write on an axis: steps of 1, 2 or 5 (times a power of ten), at most ten steps, no halves from a range of 3 on. */
export function axisTicks(from: number, to: number): number[] {
  const span = to - from
  const power = 10 ** Math.floor(Math.log10(span / 10))
  const fits = [1, 2, 5, 10].map((factor) => factor * power).find((step) => span / step <= 10)!
  const step = span >= 3 ? Math.max(1, fits) : fits
  const ticks: number[] = []
  // Rounded, because 3 * 0.1 is not exactly 0.3. The same tolerance keeps both ends, and + 0 turns -0 into 0.
  const slack = step * 1e-9
  for (let i = Math.ceil(from / step - 1e-9); i * step <= to + slack; i++) ticks.push(Number((i * step).toFixed(10)) + 0)
  return ticks
}

/** Points on two number axes, with straight lines or curves through them, e.g. data and a model. */
export interface FigurePoints {
  xLabel: string
  yLabel: string
  /** Smallest and largest value of each axis. */
  x: [number, number]
  y: [number, number]
  /** Each group has its own shape and is named in the legend. */
  groups: { label: string; points: [number, number][]; on?: boolean }[]
  /** `arrow` puts an arrowhead on the last point, e.g. for a vector or a step. */
  lines?: { label?: string; points: [number, number][]; on?: boolean; dashed?: boolean; arrow?: boolean }[]
}

/**
 * A list as cons cells: the item and an arrow to the rest. The first chain ends in `[]`.
 * Another chain has no `[]` of its own but joins cell `into` of the first one, e.g. `0 :: xs` next to `xs`.
 */
export interface FigureChain {
  label?: string
  items: (number | string)[]
  /** Positions in `items`, from 0. */
  on?: number[]
  dim?: number[]
  /** Position in the first chain that this chain points to. */
  into?: number
}

export interface FigureRow {
  label?: string
  /** Variable names that refer to this row. */
  names?: string[]
  items: (number | string)[]
  /** Small texts above and below the cells, e.g. positions. */
  above?: (number | string)[]
  below?: (number | string)[]
  on?: number[]
  dim?: number[]
  note?: string
}

export interface TreeNode {
  key: string
  text: string
  left: TreeNode | null
  right: TreeNode | null
}

const WORD = '[\\p{L}_$][\\p{L}\\p{N}_$]*'
const ROUNDING = /(?<![\p{L}\p{N}_$.])(?:Math\.(?:floor|trunc|ceil|round)|int)\(/gu
const CALL = new RegExp(`(?:${WORD}\\.)*${WORD}\\([^()]*\\)`, 'gu')
/** Not a position: what is subtracted or divided (a width or a round counter) and properties like items.length. */
const POSITION = new RegExp(`(?<![\\p{L}\\p{N}_$.]|-\\s*)${WORD}(?![\\p{L}\\p{N}_$])(?!\\s*(?:[/*.(\\[]|>>))`, 'gu')

/** One level of brackets inside is allowed: table[i][room - weights[i - 1]] */
const INDEX = '\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])*)\\]'
const ITEM = new RegExp(`${WORD}\\[[^\\[\\]\\n]*\\]`, 'gu')
const subtractedIn = (expression: string) => [...expression.matchAll(new RegExp(`-\\s*(${WORD})`, 'gu'))].map(([, name]) => name!)
const positionsIn = (expression: string) => expression.replace(ROUNDING, '(').replace(CALL, '0').match(POSITION) ?? []

/**
 * Which variables hold positions of which list, read from the code: mid in nums[mid], and also low and high,
 * because mid is calculated from them. Columns of a table are listed under "table[]": j in table[i][j].
 * shortcut: matches names in the text, not scopes. Upgrade to the parser if two functions use one name differently.
 */
export function findPositions(code: string): Map<string, Set<string>> {
  const calculated: [target: string, sources: string[], subtracted?: string[]][] = []
  const compared: [string, string][] = []
  const found = new Map<string, Set<string>>()
  const add = (list: string, names: string[]) => found.set(list, new Set([...(found.get(list) ?? []), ...names]))

  const inBrackets = [
    ...[...code.matchAll(new RegExp(`(${WORD})(?:\\[|\\.slice\\()([^\\[\\]\\n]*?)(?:\\]|\\)(?=[;,)\\s]|$))`, 'gu'))].map(([, list, inside]) => [list!, inside!] as const),
    ...[...code.matchAll(new RegExp(`(${WORD})${INDEX}${INDEX}`, 'gu'))].map(([, list, , inside]) => [`${list}[]`, inside!.replace(ITEM, '0')] as const)
  ]
  for (const [list, inside] of inBrackets) add(list, inside.split(/[:,]/).flatMap(positionsIn))
  // coin in best[amount - coin] is a distance, also where it is compared with a position.
  const distances = new Set(inBrackets.flatMap(([, inside]) => subtractedIn(inside)))
  const direct = new Map([...found].map(([list, names]) => [list, new Set(names)]))

  for (const line of code.split('\n')) {
    const assigned = new RegExp(`^\\s*(?:(?:let|const|var)\\s+)?(${WORD})\\s*=(?!=)(.*)`, 'u').exec(line)
    // An item of a list is a value, not another position.
    if (assigned && !assigned[2]!.includes('[')) calculated.push([assigned[1]!, positionsIn(assigned[2]!).filter((name) => !distances.has(name)), subtractedIn(assigned[2]!)])
    const range = new RegExp(`\\bfor\\s+(${WORD})\\s+in\\s+range\\((.*)\\)`, 'u').exec(line)
    // The third argument is the step.
    if (range) calculated.push([range[1]!, range[2]!.replace(CALL, '0').split(',').slice(0, 2).flatMap(positionsIn).filter((name) => !distances.has(name))])
    const numbered = new RegExp(`\\bfor\\s+(${WORD})\\s*,.*\\bin\\s+enumerate\\((${WORD})\\)`, 'u').exec(line)
    if (numbered) add(numbered[2]!, [numbered[1]!])
    for (const [, a, b] of line.matchAll(new RegExp(`(?<![\\p{L}\\p{N}_$.\\])])(${WORD})\\s*[<>]=?\\s*(${WORD})(?![\\p{L}\\p{N}_$.\\[(])`, 'gu'))) {
      compared.push([a!, b!], [b!, a!])
    }
  }

  for (const [list, positions] of found) {
    // A set also visits what is added on the way.
    for (const name of positions) for (const [target, sources] of calculated) if (target === name) sources.forEach((source) => positions.add(source))
    // if i < j: in table[i][j] each of them keeps its own side.
    const otherSide = direct.get(list.endsWith('[]') ? list.slice(0, -2) : `${list}[]`)
    const ruledOut = new Set([...distances, ...calculated.flatMap(([target, , subtracted]) => (positions.has(target) ? (subtracted ?? []) : []))])
    // One step only: both i and a round counter are compared with n, but only i is a position.
    for (const name of [...positions]) for (const [one, other] of compared) if (one === name && !ruledOut.has(other) && !otherSide?.has(other)) positions.add(other)
  }
  return found
}

const STRING = /"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/g
const ACCESS = new RegExp(`(?<![\\p{L}\\p{N}_$.])(${WORD})((?:\\[[^\\[\\]]*\\])+)(?!\\[)`, 'u')
/** Runs later, not every time or only in part, or changes a position or a list on the way. */
const UNCERTAIN = /=>|\+\+|--|"""|'''|\b(?:for|lambda|function|def|class|assert|case|del|delete)\b|\.(?:pop|popleft|shift|unshift|splice)\(/

/** The part of a line that only reads and runs in any case. Empty if that is not certain. */
function certainPart(code: string): string {
  let line = code.replace(STRING, '""').replace(/\/\*.*?\*\//g, '').replace(/#.*/, '').trim()
  if (UNCERTAIN.test(line)) return ''
  const condition = /^(?:\}\s*)?(?:else\s+)?(?:if|elif|while)\b/.exec(line)?.[0] ?? ''
  // x if condition else y: the condition decides what is read.
  if (/\bif\b/.test(line.slice(condition.length))) return ''
  // In Python, // is a division. Leaving out the rest is right for both.
  line = line.replace(/\/\/.*/, '').trim()
  // Two statements in one line: only one of them runs next.
  if (/;\s*\S|\{\s*\S/.test(line)) return ''
  if (condition || /^else\b/.test(line)) {
    if (/:\s+\S/.test(line)) return ''
    if (!line.endsWith(':') && !line.endsWith('{') && !/\)\s*;?$/.test(line)) return ''
  }
  // The left side of = is written. With several declarations, a later one may use an earlier one.
  const sides = line.split(/(?<![=!<>+\-*/%&|^?:])=(?!=)/)
  if (sides.length > 2 && /^(?:let|const|var)\b/.test(line)) return ''
  const read = sides.at(-1)!.split(/\band\b|\bor\b|&&|\|\||\?/)[0]!
  // In 2 < i < nums[0], Python stops after the first comparison if it is false.
  const second = [...read.matchAll(/[<>=!]=+|[<>]/g)][1]
  return second ? read.slice(0, second.index) : read
}

/**
 * The list items that the line of this step reads, as "object id:position". The line has not run yet, so the
 * variables still have the values it will use. Better nothing than something wrong: only simple lines count,
 * and only whole numbers, + and - between the brackets.
 * shortcut: reads the text of the line. Let the recorders report every access if more lines need it.
 */
export function findReads(step: TraceStep, code: string): Set<string> {
  const reads = new Set<string>()
  const active = step.stack.at(-1)
  if (step.event !== 'line' || !active) return reads
  let line = certainPart(code.split('\n')[step.line - 1] ?? '')
  const objects = new Map(step.objects.map((object) => [object.id, object]))
  const variables = new Map([...(step.stack[0]?.name === '<module>' ? step.stack[0].variables : []), ...active.variables])
  const numberOf = (expression: string) => {
    const numbers = expression.replace(new RegExp(WORD, 'gu'), (name) => variables.get(name)?.text ?? '?').replace(/\s/g, '')
    return /^-?\d+(?:[+-]-?\d+)*$/.test(numbers) ? [...numbers.matchAll(/([+-]?)(-?\d+)/g)].reduce((sum, [, sign, number]) => sum + (sign === '-' ? -1 : 1) * Number(number), 0) : undefined
  }
  // From the inside out: weights[i - 1] becomes its value before table[i][room - weights[i - 1]] is looked up.
  for (let access = ACCESS.exec(line); access; access = ACCESS.exec(line)) {
    const [all, name, brackets] = access
    let value: TraceValue | undefined = variables.get(name!)
    let cell: string | undefined
    for (const [, inside] of brackets!.matchAll(/\[([^[\]]*)\]/g)) {
      const list: TraceObject | undefined = value?.ref === undefined ? undefined : objects.get(value.ref)
      let position = numberOf(inside!)
      // Python counts negative positions from the end.
      if (position !== undefined && position < 0 && list?.type !== 'Array') position += (list?.items?.length ?? 0) + (list?.more ?? 0)
      value = list?.ordered && position !== undefined ? list.items?.[position] : undefined
      cell = value?.text === undefined ? undefined : `${list!.id}:${position}`
    }
    if (cell) reads.add(cell)
    line = line.slice(0, access.index) + (/^-?\d+$/.test(value?.text ?? '') ? value!.text! : '?') + line.slice(access.index + all.length)
  }
  return reads
}

export function parseFigure(json: string): Figure {
  return JSON.parse(json) as Figure
}

export function toTreeNode(node: FigureNode | null): TreeNode | null {
  if (node === null) return null
  const [value, left, right] = Array.isArray(node) ? node : [node, null, null]
  return { key: String(value), text: String(value).replace(/#.*/, ''), left: toTreeNode(left), right: toTreeNode(right) }
}

export function figureGraph({ edges, alone = [], directed }: FigureGraph): Graph {
  return {
    nodes: [...new Set([...edges.flatMap(([from, to]) => [from, to]), ...alone])].map((key) => ({ key, text: key })),
    edges: edges.map(([from, to, text]) => ({
      from,
      to,
      ...(directed ? { arrow: 'one' as const } : {}),
      ...(text === undefined ? {} : { text: String(text) })
    }))
  }
}

export interface PlacedNode {
  node: TreeNode
  /** Column and level, both from 0. */
  column: number
  level: number
  parent?: PlacedNode
}

/** One column per node from left to right, so nothing overlaps and a left child is always further left. */
export function layoutTree(root: TreeNode): PlacedNode[] {
  const placed: PlacedNode[] = []
  let column = 0
  const walk = (node: TreeNode, level: number, parent?: PlacedNode) => {
    const entry: PlacedNode = { node, column: 0, level, ...(parent ? { parent } : {}) }
    if (node.left) walk(node.left, level + 1, entry)
    entry.column = column++
    placed.push(entry)
    if (node.right) walk(node.right, level + 1, entry)
  }
  walk(root, 0)
  return placed
}

export function describeTree(node: TreeNode): string {
  if (!node.left && !node.right) return node.text
  return `${node.text} (${[node.left, node.right].map((child) => (child ? describeTree(child) : '–')).join(', ')})`
}

/**
 * Binary trees among the recorded objects: objects with left, right and exactly one simple value.
 * Returns nothing if a node has two parents or the links form a circle, because that is not a tree.
 */
export function findTrees(objects: readonly TraceObject[]): TreeNode[] {
  const found = new Map<number, { text: string; children: (number | null)[] }>()
  for (const object of objects) {
    if (object.more) continue
    const fields =
      object.attributes ?? object.pairs?.map(([key, value]) => [key.text?.replace(/^['"]|['"]$/g, ''), value] as const)
    const children: (number | null)[] = []
    const values: string[] = []
    let valid = fields?.length === 3
    for (const [name, value] of fields ?? []) {
      if (name === 'left' || name === 'right') {
        if (value.ref === undefined && value.text !== 'None' && value.text !== 'null') valid = false
        children[name === 'left' ? 0 : 1] = value.ref ?? null
      } else if (value.text !== undefined) {
        values.push(value.text)
      }
    }
    if (valid && values.length === 1 && children[0] !== undefined && children[1] !== undefined) {
      found.set(object.id, { text: values[0]!, children })
    }
  }

  // A node that links to something else is shown as a normal box, and so is everything above it.
  for (let changed = true; changed; ) {
    changed = false
    for (const [id, { children }] of found) {
      if (children.some((child) => child !== null && !found.has(child))) {
        found.delete(id)
        changed = true
      }
    }
  }

  const linked = [...found.values()].flatMap(({ children }) => children).filter((child) => child !== null)
  if (new Set(linked).size !== linked.length) return []
  let count = 0
  const build = (id: number | null): TreeNode | null => {
    if (id === null) return null
    count++
    const { text, children } = found.get(id)!
    return { key: String(id), text, left: build(children[0]!), right: build(children[1]!) }
  }
  const roots = [...found.keys()].filter((id) => !linked.includes(id)).map((id) => build(id)!)
  return count === found.size ? roots : []
}

/**
 * Which recorded lists are drawn as a table: every item is a list of simple values that belongs to no other object.
 * A queue stays a row of boxes. Rows that are the same list stay separate boxes, because that mistake must be visible.
 * A list has to fit in every step, so that its picture does not change halfway.
 */
export function findTables({ steps }: Trace): Set<number> {
  const tables = new Set<number>()
  const others = new Set<number>()
  for (const { objects } of steps) {
    const byId = new Map(objects.map((object) => [object.id, object]))
    const uses = new Map<number, number>()
    for (const { items, pairs, attributes } of objects) {
      for (const { ref } of [...(items ?? []), ...(pairs?.flat() ?? []), ...(attributes?.map(([, value]) => value) ?? [])]) {
        if (ref !== undefined) uses.set(ref, (uses.get(ref) ?? 0) + 1)
      }
    }
    for (const { id, type, ordered, items, more } of objects) {
      if (!ordered || type === 'deque' || !items?.length) continue
      const rows = items.map(({ ref }) => (ref !== undefined && uses.get(ref) === 1 ? byId.get(ref) : undefined))
      if (more || !rows.every((row) => row?.ordered && row.items && !row.more && row.items.every((item) => item.text !== undefined))) others.add(id)
      else if (rows.some((row) => row!.items!.length > 0)) tables.add(id)
    }
  }
  return new Set([...tables].filter((id) => !others.has(id)))
}
