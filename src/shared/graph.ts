import type { Trace, TraceObject, TraceValue } from './trace'

export interface GraphNode {
  key: string
  text: string
}

export interface GraphEdge {
  from: string
  to: string
  /** "one": only from → to. "both": both ways, in a graph that also has one-way edges. */
  arrow?: 'one' | 'both'
  text?: string
}

export interface Graph {
  nodes: GraphNode[]
  edges: GraphEdge[]
}

/** Neighbors by node, the way an adjacency list stores them. */
export type Neighbors = ReadonlyMap<string, readonly string[]>

/** Two entries that point at each other are one line. Without any one-way entry, no line needs an arrow. */
export function toGraph(neighbors: Neighbors, textOf: (key: string) => string = (key) => key): Graph {
  const has = (from: string, to: string) => neighbors.get(from)?.includes(to) ?? false
  const keys = new Set([...neighbors.keys(), ...[...neighbors.values()].flat()])
  const edges: GraphEdge[] = []
  for (const [from, others] of neighbors) {
    for (const to of new Set(others)) {
      if (!has(to, from)) edges.push({ from, to, arrow: 'one' })
      else if (!edges.some((edge) => edge.from === to && edge.to === from)) edges.push({ from, to, arrow: 'both' })
    }
  }
  if (edges.every((edge) => edge.arrow === 'both')) for (const edge of edges) delete edge.arrow
  return { nodes: [...keys].map((key) => ({ key, text: textOf(key) })), edges }
}

export interface PlacedGraphNode {
  node: GraphNode
  /** Distance from the first node of its part, so the columns are also the order of a breadth-first search. */
  column: number
  /** 0 is the middle, halves are possible. */
  row: number
}

/**
 * Edges only connect the same or neighboring columns, so a straight line never runs through a third node,
 * except within a column. Separate parts of the graph stand side by side.
 */
export function layoutGraph({ nodes, edges }: Graph): PlacedGraphNode[] {
  const placed: PlacedGraphNode[] = []
  const seen = new Set<string>()
  const byKey = new Map(nodes.map((node) => [node.key, node]))
  let column = 0
  for (const start of nodes) {
    if (seen.has(start.key)) continue
    seen.add(start.key)
    let level = [start.key]
    while (level.length > 0) {
      const next: string[] = []
      level.forEach((key, i) => {
        placed.push({ node: byKey.get(key)!, column, row: i - (level.length - 1) / 2 })
        for (const { from, to } of edges) {
          const other = from === key ? to : to === key ? from : undefined
          if (other !== undefined && !seen.has(other)) {
            seen.add(other)
            next.push(other)
          }
        }
      })
      level = next
      column++
    }
  }
  return placed
}

export function describeGraph({ nodes, edges }: Graph): string {
  const text = new Map(nodes.map((node) => [node.key, node.text]))
  const linked = new Set(edges.flatMap(({ from, to }) => [from, to]))
  return [
    ...edges.map((edge) => `${text.get(edge.from)} ${edge.arrow === 'one' ? '→' : '–'} ${text.get(edge.to)}${edge.text ? ` (${edge.text})` : ''}`),
    ...nodes.filter((node) => !linked.has(node.key)).map((node) => node.text)
  ].join(', ')
}

const unquote = (text: string) => text.replace(/^(['"])(.*)\1$/, '$2')

function neighborsIn(object: TraceObject, objects: ReadonlyMap<number, TraceObject>): Map<string, string[]> | undefined {
  if (!object.pairs || object.more) return undefined
  const neighbors = new Map<string, string[]>()
  for (const [key, value] of object.pairs) {
    const list = value.ref === undefined ? undefined : objects.get(value.ref)
    if (key.text === undefined || !list?.items || list.more || list.items.some((item) => item.text === undefined || item.text === key.text)) return undefined
    neighbors.set(key.text, list.items.map((item) => item.text!))
  }
  return neighbors
}

/**
 * Which recorded objects are graphs: a dict or Map from each node to a list or set of other nodes of the same object.
 * One matching step is enough, because nodes can be missing while a graph is built or taken apart.
 * shortcut: a node that is its own neighbor is not accepted, because groups like {'a': ['a']} look the same.
 */
export function findGraphs({ steps }: Trace): Set<number> {
  const graphs = new Set<number>()
  for (const step of steps) {
    const objects = new Map(step.objects.map((object) => [object.id, object]))
    for (const object of step.objects) {
      const neighbors = graphs.has(object.id) ? undefined : neighborsIn(object, objects)
      const linked = [...(neighbors ?? [])].flatMap(([, others]) => others.map((other) => neighbors!.has(other)))
      if (linked.length > 0 && linked.every(Boolean)) graphs.add(object.id)
    }
  }
  return graphs
}

export interface GraphMarks {
  /** By node: variables of the active call that hold this node. */
  names: Map<string, string[]>
  /** By node: is-on (its neighbors are being looked at), is-waiting (in a queue, in a stack or in a waiting call), is-seen. */
  classes: Map<string, string>
  /** Positions of the edges between the current node and the neighbor of the loop. */
  onEdges: Set<number>
  /** Variables that explain the waiting and seen nodes. */
  waiting: string[]
  seen: string[]
  /** Waiting calls of the same function hold nodes, as in a recursive search. */
  waitingCalls: boolean
}

export interface TracedGraph {
  id: number
  graph: Graph
  marks: GraphMarks
  /** The neighbor lists, which the picture replaces. Without those that a variable or another object refers to. */
  lists: Set<number>
}

/** The graphs of one step with the role of every node, read from the variables around them. */
export function readGraphs(step: Trace['steps'][number], graphs: ReadonlySet<number>, code: string): TracedGraph[] {
  const objects = new Map(step.objects.map((object) => [object.id, object]))
  const active = step.stack.at(-1)
  // Functions also use variables from outside. The innermost variable of a name counts.
  const visible = new Map(step.stack.filter((frame) => frame === active || frame.name !== active?.name).flatMap((frame) => frame.variables))
  const is = (name: string, pattern: string) => new RegExp(pattern.replaceAll('NAME', () => name.replaceAll('$', '\\$')), 'u').test(code)
  const START = '(?<![\\p{L}\\p{N}_$.])'
  const END = '(?![\\p{L}\\p{N}_$])'

  return step.objects.flatMap((object): TracedGraph[] => {
    const neighbors = graphs.has(object.id) ? neighborsIn(object, objects) : undefined
    if (!neighbors?.size) return []
    const graph = toGraph(neighbors, unquote)
    const keys = new Set(graph.nodes.map((node) => node.key))
    const marks: GraphMarks = { names: new Map(), classes: new Map(), onEdges: new Set(), waiting: [], seen: [], waitingCalls: false }
    const mark = (nodes: readonly string[], name: string) => nodes.forEach((node) => marks.classes.set(node, [marks.classes.get(node), name].filter(Boolean).join(' ')))

    for (const [name, value] of visible) {
      const held = value.ref === undefined ? undefined : objects.get(value.ref)
      if (!held || held.id === object.id || graphs.has(held.id)) continue
      const items = (held.items ?? held.pairs?.map(([key]) => key))?.map((item) => item.text)
      if (!items?.length || !items.every((item) => item !== undefined && keys.has(item))) continue
      if (is(name, `${START}NAME\\.(?:pop|popleft|shift)\\(`)) {
        marks.waiting.push(name)
        mark(items as string[], 'is-waiting')
      } else if (!held.ordered || is(name, `\\bnot\\s+in\\s+NAME${END}|\\bif\\b[^\\n]*\\bin\\s+NAME${END}|${START}NAME\\.includes\\(`)) {
        marks.seen.push(name)
        mark(items as string[], 'is-seen')
      }
    }

    const graphNames = [...visible].filter(([, value]) => value.ref === object.id).map(([name]) => name)
    const current = new Set<string>()
    const neighbor = new Set<string>()
    // A waiting call of the same function is recursion: its node is not finished yet.
    for (const frame of step.stack) {
      for (const [name, { text }] of frame.variables) {
        if (text === undefined || !keys.has(text)) continue
        if (frame === active) {
          marks.names.set(text, [...(marks.names.get(text) ?? []), name])
          // graph[node] or graph.get(node)
          if (graphNames.some((graphName) => is(name, `${START}${graphName.replaceAll('$', '\\$')}(?:\\[|\\.get\\()NAME[\\])]`))) {
            current.add(text)
            mark([text], 'is-on')
          }
          if (is(name, `\\bfor\\b[^\\n]*${START}NAME\\s+(?:in|of)\\b`)) neighbor.add(text)
        } else if (frame.name === active?.name) {
          marks.waitingCalls = true
          mark([text], 'is-waiting')
        }
      }
    }

    graph.edges.forEach(({ from, to }, i) => {
      if ((current.has(from) && neighbor.has(to)) || (current.has(to) && neighbor.has(from))) marks.onEdges.add(i)
    })

    const lists = new Set(object.pairs!.map(([, value]) => value.ref!))
    const refs = (value: TraceValue) => value.ref !== undefined && lists.delete(value.ref)
    for (const frame of step.stack) for (const [, value] of frame.variables) refs(value)
    for (const other of step.objects) {
      if (other.id === object.id) continue
      for (const value of [...(other.items ?? []), ...(other.pairs?.flat() ?? []), ...(other.attributes?.map(([, value]) => value) ?? [])]) refs(value)
    }
    return [{ id: object.id, graph, marks, lists }]
  })
}
