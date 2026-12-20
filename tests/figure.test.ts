import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { axisTicks, describeTree, figureGraph, findPositions, findReads, findTables, findTrees, layoutTree, parseFigure, toTreeNode } from '../src/shared/figure'
import type { TraceObject, TraceValue } from '../src/shared/trace'

const none: TraceValue = { text: 'None' }
const node = (id: number, value: string, left: TraceValue = none, right: TraceValue = none): TraceObject => ({
  id,
  type: 'Node',
  attributes: [['value', { text: value }], ['left', left], ['right', right]]
})

describe('trees in the step view', () => {
  test('finds a tree and places left children to the left', () => {
    const roots = findTrees([node(1, '8', { ref: 2 }, { ref: 3 }), node(2, '3', none, { ref: 4 }), node(3, '10'), node(4, '6')])
    expect(roots.map(describeTree)).toEqual(['8 (3 (–, 6), 10)'])
    expect(layoutTree(roots[0]!).map((p) => [p.node.text, p.column, p.level])).toEqual([
      ['3', 0, 1],
      ['6', 1, 2],
      ['8', 2, 0],
      ['10', 3, 1]
    ])
  })

  test('finds trees of plain objects and dicts, whose keys are quoted', () => {
    for (const [quote, empty] of [["'", 'None'], ['"', 'null']] as const) {
      const key = (name: string) => ({ text: quote + name + quote })
      const pairs: [TraceValue, TraceValue][] = [
        [key('value'), { text: '5' }],
        [key('left'), { text: empty }],
        [key('right'), { text: empty }]
      ]
      expect(findTrees([{ id: 1, type: 'Object', pairs }])).toHaveLength(1)
    }
  })

  test('keeps boxes for circles, shared nodes, other links and other uses of left and right', () => {
    expect(findTrees([node(1, '1', { ref: 2 }), node(2, '2', { ref: 1 })])).toEqual([])
    expect(findTrees([node(1, '1', { ref: 1 })])).toEqual([])
    expect(findTrees([node(1, '1', { ref: 2 }, { ref: 2 }), node(2, '2')])).toEqual([])
    expect(findTrees([node(1, '1', { ref: 9 })])).toEqual([])
    expect(findTrees([node(1, '1', { text: '4' }, { text: '7' })])).toEqual([])
    const extra = node(1, '1')
    extra.attributes!.push(['parent', none])
    expect(findTrees([extra])).toEqual([])
  })
})

describe('positions in lists', () => {
  const read = (code: string) => Object.fromEntries([...findPositions(code)].map(([list, names]) => [list, [...names].sort()]))

  test('finds low, middle and high of a binary search in both languages', () => {
    const python = 'low = 0\nhigh = len(nums) - 1\nwhile low <= high:\n    mid = (low + high) // 2\n    if nums[mid] == wanted:\n        break'
    expect(read(python).nums).toEqual(expect.arrayContaining(['high', 'low', 'mid']))
    const js = 'while (low <= high) {\n  const mid = Math.floor((low + high) / 2);\n  if (nums[mid] < wanted) {'
    expect(read(js).nums).toEqual(expect.arrayContaining(['high', 'low', 'mid']))
    expect(read(js).nums).not.toContain('wanted')
  })

  test('finds positions in slices, calculations inside the brackets and enumerate', () => {
    expect(read('left = merge_sort(numbers[:middle])\nright = merge_sort(numbers[middle:])').numbers).toEqual(['middle'])
    expect(read('const left = mergeSort(numbers.slice(0, middle));\nconst rest = numbers.slice(j);').numbers).toEqual(['j', 'middle'])
    expect(read('if numbers[(low + high) // 2] == wanted:').numbers).toEqual(['high', 'low'])
    expect(read('for i, value in enumerate(numbers):').numbers).toEqual(['i'])
  })

  test('leaves out wanted values, widths and round counters', () => {
    const bisect = 'position = bisect_left(numbers, wanted)\nif position < len(numbers) and numbers[position] == wanted:'
    expect(read(bisect).numbers).toEqual(['position'])
    expect(read('span = high - low\nmiddle = low + span // 2\nnums[middle]').nums).toEqual(['low', 'middle'])
    const rounds = 'for round in range(len(items) - 1):\n    for i in range(len(items) - 1 - round):\n        if items[i] > items[i + 1]:'
    expect(read(rounds).items).toEqual(['i'])
    const js = 'for (let round = 0; round < n - 1; round++) {\n  for (let i = 0; i < n - 1 - round; i++) {\n    if (items[i] > items[i + 1]) {'
    expect(read(js).items).toEqual(['i', 'n'])
  })

  test('finds rows and columns of a table, but no distances', () => {
    const knapsack = 'if weight <= room:\n    best[row][room] = max(best[row][room], best[row - 1][room - weight] + value)'
    expect(read(knapsack)).toEqual({ best: ['row'], 'best[]': ['room'] })
    expect(read('for i in range(1, n):\n    table[i][w - weights[i - 1]]')).toEqual({ table: ['i', 'n'], weights: ['i', 'n'], 'table[]': ['w'] })
    expect(read('for total in range(coin, amount + 1):\n    best[total] += best[total - coin]')).toEqual({ best: ['amount', 'total'] })
  })

  test('keeps rows and columns apart, and looks past one level of brackets', () => {
    const triangle = 'for i in range(n):\n    for j in range(m):\n        if i < j:\n            dp[i][j] = 1'
    expect(read(triangle)).toEqual({ dp: ['i', 'n'], 'dp[]': ['j', 'm'] })
    expect(read('total = coin\nwhile total <= amount:\n    best[total] += best[total - coin]')).toEqual({ best: ['amount', 'total'] })
    expect(read('before = total - coin\nif coin <= total:\n    best[total] = best[before] + 1')).toEqual({ best: ['before', 'total'] })
    expect(read('table[i][weights[i - 1] + w]')['table[]']).toEqual(['w'])
    expect(read('table[order[i]][j]')['table[]']).toEqual(['j'])
  })

  test('keeps lists apart and leaves out values that are no positions', () => {
    expect(read('while i < n and left[i] <= right[j]:\n    total = total + left[i]')).toEqual({ left: ['i', 'n'], right: ['j'] })
    expect(read('current = nums[i]\nj = i - 1\nwhile nums[j] > current:\n    nums[j + 1] = nums[j]').nums).toEqual(['i', 'j'])
    expect(read('names.map((name) => name.length)')).toEqual({})
  })
})

describe('tables in the step view', () => {
  const list = (id: number, ...items: (string | number)[]): TraceObject => ({
    id, type: 'list', ordered: true, items: items.map((item) => (typeof item === 'number' ? { ref: item } : { text: item }))
  })
  const find = (...steps: TraceObject[][]) =>
    [...findTables({ truncated: false, steps: steps.map((objects) => ({ event: 'line', line: 1, output: '', stack: [], objects })) })]

  test('finds lists of lists, also while rows are added', () => {
    expect(find([list(1)], [list(1, 2), list(2, '0', '0')], [list(1, 2, 3), list(2, '0', '1'), list(3)])).toEqual([1])
  })

  test('keeps boxes for shared rows, other contents and lists that only fit in some steps', () => {
    expect(find([list(1, 2, 2), list(2, '0')])).toEqual([])
    expect(find([list(1, 2), list(2, '0'), list(3, 2, '5')])).toEqual([])
    expect(find([list(1, 2, '5'), list(2, '0')])).toEqual([])
    expect(find([list(1, 2), list(2)])).toEqual([])
    expect(find([list(1, 2), list(2, '0')], [list(1, 2), list(2, 3), list(3, '0')])).toEqual([])
    expect(find([list(1, 2), { ...list(2, '0'), more: 9 }])).toEqual([])
    expect(find([{ ...list(1, 2), type: 'deque' }, list(2, '0')])).toEqual([])
  })
})

describe('values that a line reads', () => {
  const list = (id: number, type: string, ...items: (string | { ref: number })[]): TraceObject => ({
    id, type, ordered: true, items: items.map((item) => (typeof item === 'string' ? { text: item } : item))
  })
  const read = (line: string, type = 'list') => [
    ...findReads({
      event: 'line', line: 2, output: '',
      stack: [{ name: 'f', variables: [['table', { ref: 1 }], ['weights', { ref: 4 }], ['i', { text: '1' }], ['j', { text: '2' }], ['word', { text: "'abc'" }]] }],
      objects: [list(1, type, { ref: 2 }, { ref: 3 }), list(2, type, '0', '1', '2'), list(3, type, '3', '4', '5'), list(4, type, '2', '7')]
    }, `first\n${line}`)
  ]

  test('finds cells above and to the left, but not the one that is written', () => {
    expect(read('    table[i][j] = table[i - 1][j] + table[i][j - 1]')).toEqual(['2:2', '3:1'])
    expect(read('table[i][j] += table[i-1][j];')).toEqual(['3:2', '2:2'])
    expect(read('if (table[i][j] === 1) {', 'Array')).toEqual(['3:2'])
  })

  test('looks up positions that come from another list', () => {
    expect(read('best = table[i - 1][j - weights[i - 1]]')).toEqual(['4:0', '2:0'])
  })

  test('counts negative positions from the end only in Python', () => {
    expect(read('return table[-1][-1]')).toEqual(['3:2'])
    expect(read('return table[-1][-1];', 'Array')).toEqual([])
  })

  test('leaves out what may not run', () => {
    expect(read('while weights[i] > 3 and weights[i - 2] > 0:')).toEqual(['4:1'])
    expect(read('x = table[0][0] if i else table[0][1]')).toEqual([])
    expect(read('if weights[0] > 1: x = weights[1]')).toEqual([])
    expect(read('if weights[0] > 1:')).toEqual(['4:0'])
    expect(read('if (weights[0]) > 1 + (weights[1]):')).toEqual(['4:0', '4:1'])
    expect(read('if (min(weights[0], 1) > 1) return weights[1];', 'Array')).toEqual([])
    expect(read('if (min(weights[0], 1) > 1) {', 'Array')).toEqual(['4:0'])
    expect(read('} else if (weights[0] > 1) {', 'Array')).toEqual(['4:0'])
    expect(read('const x = weights[0] > 1 ? table[0][0] : table[0][1];', 'Array')).toEqual(['4:0'])
  })

  test.each([
    'x = 1  # weights[0]', 'let x = 1; // weights[0]', 'let x = /* weights[0] */ 1;', 'x = """say "weights[0]" now"""',
    'weights[0], weights[1] = 1, 2', 'x = weights[i] = 0', '[weights[0], weights[1]] = [1, 2];', 'weights[0] = 1; weights[1] = 2;', 'del weights[0]',
    'f = lambda x: weights[0] + x', 'const f = () => weights[0];', 'const f = function() { return weights[0]; };', 'get(i) { return weights[i]; }',
    'x = [weights[0] for y in other]', 'assert i == 1, weights[0]', 'if 2 < i < weights[0]:', 'x = weights[0] // 2 if i else 0',
    'for (let k = 0; k < 0; k++) x += weights[0];', 'for (let i = 0; i < weights[0]; i++) {', 'for x in range(weights[0]):',
    'i = 0; x = weights[i];', 'const i = 0, x = weights[i];', 'x = i++ + weights[i];', 'x = weights.pop() + weights[0]'
  ])('outlines nothing for %s', (line) => {
    expect(read(line)).toEqual([])
    expect(read(line, 'Array')).toEqual([])
  })

  test('leaves out what it cannot know', () => {
    expect(read('x = max(table[0][j] for j in range(2))')).toEqual([])
    expect(read('const x = rows.map((j) => table[0][j]);', 'Array')).toEqual([])
    expect(read('x = table[i * 2][0] + weights[5] + weights[0:1] + word[0] + other[0]')).toEqual([])
    expect(read('print("table[0][0]", self.weights[0], weights)')).toEqual([])
  })
})

test('axisTicks counts in round steps', () => {
  expect(axisTicks(0, 4)).toEqual([0, 1, 2, 3, 4])
  expect(axisTicks(-1.5, 2.5)).toEqual([-1, 0, 1, 2])
  expect(axisTicks(5, 35)).toEqual([5, 10, 15, 20, 25, 30, 35])
  expect(axisTicks(0, 450000)).toHaveLength(10)
  expect(axisTicks(0, 0.3)).toEqual([0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3])
  expect(axisTicks(-0.3, 0.3)).toEqual([-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3])
  expect(axisTicks(-0.3, 0.3).every((tick) => !Object.is(tick, -0))).toBe(true)
  expect(axisTicks(0, 1)).toEqual([0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])
})

describe('figures in the content', () => {
  const files = readdirSync('content', { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.md'))
  const figures = files.flatMap((file) =>
    [...readFileSync(join('content', file), 'utf8').matchAll(/```figure\r?\n([\s\S]*?)```/g)].map((match) => [file, match[1]!] as const)
  )

  test('are all found and stand on their own between paragraphs', () => {
    expect(figures.length).toBeGreaterThan(20)
    for (const file of files) {
      const text = readFileSync(join('content', file), 'utf8').replaceAll('\r\n', '\n')
      expect(text.match(/```figure/g)?.length ?? 0, file).toBe(text.match(/\n\n```figure\n[^\n]*\n```(?=\n(?:\n|$))/g)?.length ?? 0)
    }
  })

  test.each(figures)('%s', (_file, json) => {
    const figure = parseFigure(json)
    expect(figure.alt.trim().length).toBeGreaterThan(0)
    expect(['tree', 'graph', 'cells', 'chain', 'stack', 'steps', 'flow', 'lines', 'points']).toContain(figure.type)
    if (figure.type === 'tree') {
      for (const tree of figure.trees) {
        const keys = layoutTree(toTreeNode(tree.root)!).map((placed) => placed.node.key)
        expect(new Set(keys).size).toBe(keys.length)
        for (const marked of [...(tree.on ?? []), ...(tree.dim ?? []), ...Object.keys(tree.labels ?? {})]) {
          expect(keys).toContain(String(marked))
        }
      }
    }
    if (figure.type === 'graph') {
      for (const graph of figure.graphs) {
        const keys = figureGraph(graph).nodes.map((node) => node.key)
        expect(keys).toEqual(expect.arrayContaining([...(graph.on ?? []), ...(graph.dim ?? []), ...Object.keys(graph.labels ?? {})]))
        for (const i of graph.onEdges ?? []) expect(i).toBeLessThan(graph.edges.length)
        // GraphView draws neither a line from a node to itself nor two lines between the same nodes.
        const pairs = graph.edges.map(([from, to]) => [from, to].sort().join(' '))
        expect(graph.edges.every(([from, to]) => from !== to)).toBe(true)
        expect(new Set(pairs).size).toBe(pairs.length)
      }
    }
    if (figure.type === 'lines') {
      expect(figure.lines.length).toBeGreaterThan(1)
      for (const line of figure.lines) expect(line.values.length).toBeGreaterThan(1)
    }
    if (figure.type === 'points') {
      const all = [...figure.groups, ...(figure.lines ?? [])].flatMap((part) => part.points)
      for (const [x, y] of all) {
        expect(x >= figure.x[0] && x <= figure.x[1], `x ${x}`).toBe(true)
        expect(y >= figure.y[0] && y <= figure.y[1], `y ${y}`).toBe(true)
      }
      for (const line of figure.lines ?? []) expect(line.points.length).toBeGreaterThan(1)
      expect(figure.groups.length).toBeLessThanOrEqual(3)
    }
    if (figure.type === 'steps') {
      expect(figure.steps.length).toBeGreaterThan(1)
      for (const step of figure.steps) if (step.mark) expect(step.text).toContain(step.mark)
    }
    if (figure.type === 'chain') {
      const [first, ...others] = figure.chains
      for (const chain of figure.chains) {
        expect(chain.items.length).toBeGreaterThan(0)
        for (const i of [...(chain.on ?? []), ...(chain.dim ?? [])]) expect(i).toBeLessThan(chain.items.length)
      }
      expect(first!.into).toBeUndefined()
      for (const chain of others) if (chain.into !== undefined) expect(chain.into).toBeLessThan(first!.items.length)
    }
    if (figure.type === 'cells') {
      for (const row of figure.rows) {
        for (const i of [...(row.on ?? []), ...(row.dim ?? [])]) expect(i).toBeLessThan(row.items.length)
        for (const marks of [row.above, row.below]) if (marks) expect(marks).toHaveLength(row.items.length)
      }
    }
  })
})
