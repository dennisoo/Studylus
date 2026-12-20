import { describe, expect, test } from 'vitest'
import { describeGraph, findGraphs, layoutGraph, type Neighbors, readGraphs, toGraph } from '../src/shared/graph'
import type { Trace, TraceObject, TraceStep, TraceValue } from '../src/shared/trace'

const neighbors = (graph: Record<string, string[]>): Neighbors => new Map(Object.entries(graph))
const text = (value: string): TraceValue => ({ text: `'${value}'` })

/** Records a dict of lists: the dict is object 1, the lists follow. */
function dict(graph: Record<string, string[]>): TraceObject[] {
  const entries = Object.entries(graph)
  return [
    { id: 1, type: 'dict', pairs: entries.map(([key], i) => [text(key), { ref: i + 2 }]) },
    ...entries.map(([, others], i) => ({ id: i + 2, type: 'list', ordered: true, items: others.map(text) }))
  ]
}
const step = (objects: TraceObject[], ...stack: TraceStep['stack']): TraceStep => ({ event: 'line', line: 1, output: '', stack, objects })
const trace = (...steps: TraceStep[]): Trace => ({ steps, truncated: false })
const square = { a: ['b', 'c'], b: ['a', 'd'], c: ['a', 'd'], d: ['b', 'c'] }

describe('graphs', () => {
  test('two entries that point at each other are one line, one-way entries get an arrow', () => {
    expect(describeGraph(toGraph(neighbors({ a: ['b', 'c'], b: ['a'], c: ['a'], d: [] })))).toBe('a – b, a – c, d')
    const mixed = toGraph(neighbors({ a: ['b'], b: ['a', 'c'], c: [] }))
    expect(mixed.edges).toEqual([{ from: 'a', to: 'b', arrow: 'both' }, { from: 'b', to: 'c', arrow: 'one' }])
  })

  test('columns are distances, and separate parts stand side by side', () => {
    const placed = layoutGraph(toGraph(neighbors({ ...square, x: ['y'], y: ['x'] })))
    expect(Object.fromEntries(placed.map(({ node, column }) => [node.key, column]))).toEqual({ a: 0, b: 1, c: 1, d: 2, x: 3, y: 4 })
    expect(new Set(placed.map(({ column, row }) => `${column} ${row}`)).size).toBe(6)
  })

  test('finds dicts whose lists only name other keys, also while they are built', () => {
    expect([...findGraphs(trace(step(dict(square))))]).toEqual([1])
    expect([...findGraphs(trace(step(dict({ a: ['b'] })), step(dict({ a: ['b'], b: ['a'] }))))]).toEqual([1])
    const others: Record<string, string[]>[] = [{ a: ['b'] }, { a: ['a'] }, { a: [], b: [] }, {}]
    for (const other of others) {
      expect(findGraphs(trace(step(dict(other)))).size).toBe(0)
    }
  })

  test('reads the current node, the queue and the seen nodes from the variables', () => {
    const objects = [
      ...dict(square),
      { id: 10, type: 'deque', ordered: true, items: [text('c')] },
      { id: 11, type: 'set', ordered: false, items: ['a', 'b', 'c'].map(text) },
      { id: 12, type: 'list', ordered: true, items: [text('a')] }
    ]
    const now = step(objects, {
      name: 'bfs',
      variables: [['graph', { ref: 1 }], ['queue', { ref: 10 }], ['seen', { ref: 11 }], ['order', { ref: 12 }], ['node', text('b')], ['neighbor', text('a')]]
    })
    const [found] = readGraphs(now, new Set([1]), 'node = queue.popleft()\nfor neighbor in graph[node]:\nif neighbor not in seen:')
    expect(found!.marks.waiting).toEqual(['queue'])
    expect(found!.marks.seen).toEqual(['seen'])
    expect(Object.fromEntries(found!.marks.classes)).toEqual({ "'a'": 'is-seen', "'b'": 'is-seen is-on', "'c'": 'is-waiting is-seen' })
    expect(Object.fromEntries(found!.marks.names)).toEqual({ "'a'": ['neighbor'], "'b'": ['node'] })
    // The edge a – b comes first.
    expect([...found!.marks.onEdges]).toEqual([0])
    expect([...found!.lists]).toEqual([2, 3, 4, 5])
  })

  test.each(['if node in seen:', 'if neighbor not in seen:', 'if (seen.includes(node)) {'])('a list counts as seen when the code checks it: %s', (code) => {
    const objects = [...dict(square), { id: 10, type: 'list', ordered: true, items: [text('a')] }]
    const now = step(objects, { name: 'bfs', variables: [['graph', { ref: 1 }], ['seen', { ref: 10 }]] })
    expect(readGraphs(now, new Set([1]), code)[0]!.marks.seen).toEqual(['seen'])
    expect(readGraphs(now, new Set([1]), 'seen.append(node)')[0]!.marks.seen).toEqual([])
  })

  test('a step where a node becomes its own neighbor is not drawn as a graph', () => {
    expect(readGraphs(step(dict({ a: ['a', 'b'], b: ['a'] })), new Set([1]), '')).toEqual([])
  })

  test('marks the nodes of waiting calls, uses variables from outside and keeps lists with their own name', () => {
    const objects = [...dict(square), { id: 10, type: 'set', ordered: false, items: [text('a')] }]
    const now = step(
      objects,
      { name: '<module>', variables: [['graph', { ref: 1 }], ['seen', { ref: 10 }], ['start', text('d')]] },
      { name: 'visit', variables: [['node', text('a')]] },
      { name: 'visit', variables: [['node', text('b')], ['others', { ref: 3 }]] }
    )
    const [found] = readGraphs(now, new Set([1]), 'for (const other of graph.get(node)) {')
    expect(Object.fromEntries(found!.marks.classes)).toEqual({ "'a'": 'is-seen is-waiting', "'b'": 'is-on' })
    expect(found!.marks.waitingCalls).toBe(true)
    expect([...found!.lists]).toEqual([2, 4, 5])
  })
})
