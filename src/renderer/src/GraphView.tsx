import type { KeyboardEvent } from 'react'
import { describeGraph, type Graph, layoutGraph } from '../../shared/graph'

const RADIUS = 16
const ROW_HEIGHT = 62
const NOTE_HEIGHT = 16

const widthOf = (text: string) => Math.max(RADIUS * 2, text.length * 8 + 16)

interface Point {
  x: number
  y: number
}

/** The point where a line from the middle of a rounded node towards `to` leaves the node, plus `gap`. */
function leave(from: Point, to: Point, width: number, gap: number): Point {
  const length = Math.hypot(to.x - from.x, to.y - from.y)
  const [ux, uy] = [(to.x - from.x) / length, (to.y - from.y) / length]
  const side = width / 2 - RADIUS
  let distance = RADIUS / Math.abs(uy)
  if (Math.abs(ux) * distance > side) distance = side * Math.abs(ux) + Math.sqrt(RADIUS ** 2 - (side * uy) ** 2)
  return { x: from.x + ux * (distance + gap), y: from.y + uy * (distance + gap) }
}

interface GraphViewProps {
  graph: Graph
  label?: string
  /** Extra class names and a text below the node, both by node key. */
  classes?: ReadonlyMap<string, string>
  notes?: ReadonlyMap<string, string>
  onEdges?: ReadonlySet<number>
  /** Makes the nodes to buttons. */
  onSelect?(key: string): void
  selected?: string
  selectLabel?(text: string): string
}

export function GraphView({ graph, label, classes, notes, onEdges, onSelect, selected, selectLabel }: GraphViewProps) {
  const placed = layoutGraph(graph)
  const widest = Math.max(...placed.map(({ node }) => widthOf(node.text)))
  const noteWidth = Math.max(0, ...[...(notes?.values() ?? [])].map((note) => note.length * 7))
  // The text of an edge needs room between the nodes.
  const edgeText = Math.max(0, ...graph.edges.map(({ text }) => (text?.length ?? 0) * 8))
  const gap = Math.max(widest + 48, widest + edgeText + 24, noteWidth + 12)
  const margin = Math.max(widest, noteWidth) / 2 + 2
  const top = Math.min(...placed.map(({ row }) => row))
  const at = new Map(
    placed.map(({ node, column, row }) => [node.key, { x: margin + column * gap, y: RADIUS + 4 + (row - top) * ROW_HEIGHT, column, row, text: node.text }])
  )
  const height = Math.max(...[...at.values()].map(({ y }) => y)) + RADIUS + NOTE_HEIGHT + 4
  const lines = graph.edges.map((edge) => {
    const [a, b] = [at.get(edge.from)!, at.get(edge.to)!]
    // Within a column, the line goes around the nodes in between.
    const around = a.column === b.column && Math.abs(a.row - b.row) > 1
    const bend = { x: (a.x + b.x) / 2 + (around ? widest + 24 : 0), y: (a.y + b.y) / 2 }
    const start = leave(a, bend, widthOf(a.text), edge.arrow === 'both' ? 9 : 0)
    const end = leave(b, bend, widthOf(b.text), edge.arrow ? 9 : 0)
    return { edge, a, b, bend, start, end }
  })
  // A line around the nodes of the last column bulges out to the right, and its text sits on the bulge.
  const width = Math.max(
    margin * 2 + Math.max(...placed.map(({ column }) => column)) * gap + 12,
    ...lines.map(({ edge, a, b, bend, start, end }) =>
      Math.max((start.x + 2 * bend.x + end.x) / 4, (a.x + b.x + 2 * bend.x) / 4 + (edge.text?.length ?? 0) * 4) + 4
    )
  )

  return (
    <svg
      className="tree-view graph-view"
      role={onSelect ? 'group' : 'img'}
      aria-label={label ?? describeGraph(graph)}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
    >
      {lines.map(({ edge, a, b, bend, start, end }, i) => {
        const active = onEdges?.has(i)
        const head = (tip: Point) => {
          const angle = (Math.atan2(tip.y - bend.y, tip.x - bend.x) * 180) / Math.PI
          return <path className="graph-arrow" d="M0-4.5 9 0 0 4.5Z" transform={`translate(${tip.x} ${tip.y}) rotate(${angle})`} />
        }
        return (
          <g key={`${edge.from} ${edge.to}`} className={active ? 'graph-edge is-on' : 'graph-edge'}>
            <path className="graph-line" d={`M${start.x} ${start.y}Q${bend.x} ${bend.y} ${end.x} ${end.y}`} />
            {edge.arrow && head(end)}
            {edge.arrow === 'both' && head(start)}
            {edge.text && (
              <text x={(a.x + b.x + 2 * bend.x) / 4} y={bend.y} dominantBaseline="central">
                {edge.text}
              </text>
            )}
          </g>
        )
      })}
      {graph.nodes.map((node) => {
        const { x, y } = at.get(node.key)!
        const nodeWidth = widthOf(node.text)
        const note = notes?.get(node.key)
        const select = onSelect && {
          role: 'button',
          tabIndex: 0,
          'aria-label': selectLabel?.(node.text) ?? node.text,
          'aria-pressed': selected === node.key,
          onClick: () => onSelect(node.key),
          onKeyDown: (event: KeyboardEvent) => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            event.preventDefault()
            onSelect(node.key)
          }
        }
        return (
          <g
            key={node.key}
            className={`tree-node ${classes?.get(node.key) ?? ''}${selected === node.key ? ' is-on' : ''}`}
            data-node={node.text}
            {...select}
          >
            <rect x={x - nodeWidth / 2} y={y - RADIUS} width={nodeWidth} height={RADIUS * 2} rx={RADIUS} />
            <text x={x} y={y} dominantBaseline="central">
              {node.text}
            </text>
            {note && (
              <text className="tree-note" x={x} y={y + RADIUS + 12}>
                {note}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
