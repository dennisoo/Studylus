import { axisTicks, describeTree, type Figure, type FigureChain, figureGraph, type FigureLine, type FigurePoints, type FigureRow, layoutTree, toTreeNode, type TreeNode } from '../../shared/figure'
import { GraphView } from './GraphView'
import { renderInline } from './TaskText'

const NODE_HEIGHT = 32
const LEVEL_HEIGHT = 66
const LABEL_HEIGHT = 18

interface TreeViewProps {
  root: TreeNode
  label: string
  /** Extra class names and a text below the node, both by node key. */
  classes?: ReadonlyMap<string, string>
  notes?: ReadonlyMap<string, string>
}

export function TreeView({ root, label, classes, notes }: TreeViewProps) {
  const placed = layoutTree(root)
  const widthOf = (text: string) => Math.max(NODE_HEIGHT, text.length * 8 + 16)
  const noteWidth = Math.max(0, ...[...(notes?.values() ?? [])].map((note) => note.length * 7))
  // Nodes on the same level are at least two columns apart, so a note may be two columns wide.
  const gap = Math.max(noteWidth / 2, ...placed.map(({ node }) => widthOf(node.text))) + 12
  // The longest note can stick out at both sides.
  const margin = Math.max(gap, noteWidth) / 2
  const x = (column: number) => margin + column * gap
  const y = (level: number) => NODE_HEIGHT / 2 + 1 + level * LEVEL_HEIGHT
  const width = margin * 2 + (placed.length - 1) * gap
  const height = y(Math.max(...placed.map(({ level }) => level))) + NODE_HEIGHT / 2 + LABEL_HEIGHT

  return (
    <svg className="tree-view" role="img" aria-label={label} width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {placed.map(({ node, column, level, parent }) =>
        parent ? (
          <line
            key={node.key}
            className={`tree-edge ${classes?.get(node.key) ?? ''}`}
            x1={x(parent.column)}
            y1={y(parent.level)}
            x2={x(column)}
            y2={y(level)}
          />
        ) : null
      )}
      {placed.map(({ node, column, level }) => {
        const nodeWidth = widthOf(node.text)
        const note = notes?.get(node.key)
        return (
          <g key={node.key} className={`tree-node ${classes?.get(node.key) ?? ''}`} data-node={node.text}>
            <rect
              x={x(column) - nodeWidth / 2}
              y={y(level) - NODE_HEIGHT / 2}
              width={nodeWidth}
              height={NODE_HEIGHT}
              rx={NODE_HEIGHT / 2}
            />
            <text x={x(column)} y={y(level)} dominantBaseline="central">
              {node.text}
            </text>
            {note && (
              <text className="tree-note" x={x(column)} y={y(level) + NODE_HEIGHT / 2 + 12}>
                {note}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

const marked = (base: string, on?: boolean, dim?: boolean) => `${base}${on ? ' is-on' : ''}${dim ? ' is-dim' : ''}`

/** Rows under one header line are a table, so their columns get the same width. */
function columnWidths(rows: FigureRow[]): number[] | undefined {
  const count = rows[0]?.items.length
  if (rows.length < 2 || !rows[0]!.above || rows.some((row) => row.items.length !== count)) return undefined
  return rows[0]!.items.map((_, i) =>
    Math.max(...rows.map((row) => Math.max(String(row.items[i]).length * 8 + 22, String(row.above?.[i] ?? '').length * 7 + 10)))
  )
}

function CellRow({ row, widths }: { row: FigureRow; widths?: number[] }) {
  return (
    <div className="figure-row">
      <div className="figure-row-head">
        {row.label && <span>{renderInline(row.label)}</span>}
        {row.names?.map((name) => (
          <code key={name} className="figure-name">
            {name}
          </code>
        ))}
        {row.names && (
          <svg width="26" height="10" viewBox="0 0 26 10" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 5h23M20 1l4 4-4 4" />
          </svg>
        )}
      </div>
      <div className="figure-cells">
        {row.items.length === 0 && <span className="figure-cell is-dim">&nbsp;</span>}
        {row.items.map((item, i) => (
          <span key={i} className="figure-cell-column" style={{ minWidth: widths?.[i] }}>
            {row.above && <small>{row.above[i] ?? ''}</small>}
            <span className={marked('figure-cell', row.on?.includes(i), row.dim?.includes(i))}>{item}</span>
            {row.below && <small>{row.below[i] ?? ''}</small>}
          </span>
        ))}
      </div>
      {row.note && <span className="figure-note">{renderInline(row.note)}</span>}
    </div>
  )
}

const CELL = { head: 40, tail: 22, height: 32, gap: 24, row: 56 }

/** Cons cells in a row. A chain with `into` sits below the first one and its last arrow goes up into that cell. */
function ChainView({ chains }: { chains: FigureChain[] }) {
  const head = Math.max(CELL.head, ...chains.flatMap(({ items }) => items.map((item) => textWidth(String(item)) + 14)))
  const left = Math.max(0, ...chains.map(({ label }) => (label ? textWidth(label) + 14 : 0)))
  // Column of the first cell of each chain: a joined chain ends right before the cell it points to.
  const starts = chains.map(({ items, into }, i) => (i > 0 && into !== undefined ? into - items.length : 0))
  const shift = Math.max(0, -Math.min(...starts))
  const x = (column: number) => left + 1 + (column + shift) * (head + CELL.tail + CELL.gap)
  const columns = Math.max(...chains.map(({ items }, i) => starts[i]! + items.length + (i === 0 ? 1 : 0)))
  const width = x(columns) - CELL.gap
  const height = (chains.length - 1) * CELL.row + CELL.height + 2
  const arrow = (x1: number, y1: number, x2: number, y2: number, className: string) => {
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
    return (
      <>
        <line className={`tree-edge ${className}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        <path className={`chain-arrow ${className}`} d="M-9-4.5 0 0-9 4.5Z" transform={`translate(${x2} ${y2}) rotate(${angle})`} />
      </>
    )
  }
  return (
    <svg className="tree-view" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {chains.map(({ label, items, on, dim, into }, c) => {
        const top = 1 + c * CELL.row
        const mid = top + CELL.height / 2
        const at = (i: number) => x(starts[c]! + i)
        return (
          <g key={c}>
            {label && (
              <text className="chain-label" x={0} y={mid} dominantBaseline="central">
                {label}
              </text>
            )}
            {items.map((item, i) => {
              const cls = `${on?.includes(i) ? 'is-on' : ''} ${dim?.includes(i) ? 'is-dim' : ''}`
              const tail = at(i) + head + CELL.tail / 2
              return (
                <g key={i}>
                  {i < items.length - 1 && arrow(tail, mid, at(i + 1), mid, cls)}
                  <g className={`tree-node ${cls}`}>
                    <rect x={at(i)} y={top} width={head} height={CELL.height} />
                    <rect x={at(i) + head} y={top} width={CELL.tail} height={CELL.height} />
                    <line className="chain-divider" x1={at(i) + head} y1={top} x2={at(i) + head} y2={top + CELL.height} />
                    <text x={at(i) + head / 2} y={mid} dominantBaseline="central">
                      {item}
                    </text>
                    <circle className="chain-dot" cx={tail} cy={mid} r={2.5} />
                  </g>
                </g>
              )
            })}
            {c === 0 ? (
              <>
                {items.length > 0 && arrow(at(items.length - 1) + head + CELL.tail / 2, mid, at(items.length), mid, '')}
                <g className="tree-node is-dim">
                  <rect x={at(items.length)} y={top} width={head} height={CELL.height} />
                  <text x={at(items.length) + head / 2} y={mid} dominantBaseline="central">
                    []
                  </text>
                </g>
              </>
            ) : (
              into !== undefined && items.length > 0 && arrow(at(items.length - 1) + head + CELL.tail / 2, mid, x(into) + head / 2, 1 + CELL.height, '')
            )}
          </g>
        )
      })}
    </svg>
  )
}

const PLOT = { left: 34, top: 20, width: 340, height: 190, right: 90, bottom: 40 }
const LABEL_GAP = 14
const textWidth = (text: string) => text.length * 7.5

/** Room for the numbers at the left and the names of the lines at the right. */
function plotMargins(ticks: number[], labels: string[]) {
  const longest = (texts: string[]) => Math.max(0, ...texts.map(textWidth))
  return { left: Math.max(PLOT.left, longest(ticks.map(String)) + 8), right: Math.max(PLOT.right, longest(labels) + 8) }
}

/** Moves the names of lines that end close together apart, downwards, and back up where they would leave the plot. */
function spreadLabels(ends: number[], bottom: number): number[] {
  const result = [...ends]
  const order = ends.map((_, i) => i).sort((a, b) => ends[a]! - ends[b]!)
  let last = -Infinity
  for (const i of order) last = result[i] = Math.max(ends[i]!, last + LABEL_GAP)
  let limit = bottom
  for (const i of order.reverse()) {
    result[i] = Math.min(result[i]!, limit)
    limit = result[i]! - LABEL_GAP
  }
  return result
}

interface AxesProps {
  xTicks: number[]
  yTicks: number[]
  x(value: number): number
  y(value: number): number
  left: number
  width: number
  height: number
}

/** A grid with a number at every line. The axes are stronger and go through zero, or along the edge without a zero. */
function Axes({ xTicks, yTicks, x, y, left, width, height }: AxesProps) {
  const right = left + width
  const bottom = PLOT.top + height
  const axisX = xTicks.includes(0) ? x(0) : left
  const axisY = yTicks.includes(0) ? y(0) : bottom
  return (
    <>
      {yTicks.map((value) => (
        <g key={`y${value}`}>
          <line className="lines-grid" x1={left} x2={right} y1={y(value)} y2={y(value)} />
          <text x={left - 8} y={y(value)} textAnchor="end" dominantBaseline="central">
            {value}
          </text>
        </g>
      ))}
      {xTicks.map((value) => (
        <g key={`x${value}`}>
          <line className="lines-grid" x1={x(value)} x2={x(value)} y1={PLOT.top} y2={bottom} />
          <text x={x(value)} y={bottom + 16} textAnchor="middle">
            {value}
          </text>
        </g>
      ))}
      <line className="lines-axis" x1={left} x2={right} y1={axisY} y2={axisY} />
      <line className="lines-axis" x1={axisX} x2={axisX} y1={PLOT.top} y2={bottom} />
    </>
  )
}

/** One line stands out, the others stay neutral. All are named at their end, so color is never the only clue. */
function LinesView({ lines, xLabel, yLabel }: { lines: FigureLine[]; xLabel: string; yLabel: string }) {
  const count = Math.max(...lines.map((line) => line.values.length))
  const top = Math.max(...lines.flatMap((line) => line.values))
  const ticks = axisTicks(0, top)
  const margin = plotMargins(ticks, lines.map((line) => line.label))
  const x = (value: number) => margin.left + (value / count) * PLOT.width
  const y = (value: number) => PLOT.top + (1 - value / top) * PLOT.height
  const width = margin.left + PLOT.width + margin.right
  const height = PLOT.top + PLOT.height + PLOT.bottom
  const labelY = spreadLabels(lines.map((line) => y(line.values.at(-1)!)), PLOT.top + PLOT.height)
  return (
    <svg className="lines-view" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <text x={0} y={9}>
        {yLabel}
      </text>
      <Axes xTicks={axisTicks(1, count)} yTicks={ticks} x={x} y={y} left={margin.left} width={PLOT.width} height={PLOT.height} />
      <text x={margin.left + PLOT.width / 2} y={height - 4} textAnchor="middle">
        {xLabel}
      </text>
      {lines.map(({ label, values, on }, i) => (
        <g key={label} className={on ? 'lines-line is-on' : 'lines-line'}>
          <polyline points={values.map((value, j) => `${x(j + 1)},${y(value)}`).join(' ')} />
          <text x={x(values.length) + 8} y={labelY[i]} dominantBaseline="central">
            {label}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** Shape and fill tell the groups apart, not only the color. */
function PointMark({ x, y, group, on }: { x: number; y: number; group: number; on?: boolean }) {
  const className = on ? 'points-mark is-on' : 'points-mark'
  if (group % 3 === 0) return <circle className={className} cx={x} cy={y} r={4.5} />
  if (group % 3 === 1) return <rect className={`${className} is-open`} x={x - 4.5} y={y - 4.5} width={9} height={9} />
  return <path className={`${className} is-open`} d={`M${x} ${y - 6}l6 10h-12Z`} />
}

function PointsView({ xLabel, yLabel, x: [left, right], y: [bottom, top], groups, lines = [] }: FigurePoints) {
  const ticks = axisTicks(bottom, top)
  // Axes of a similar length get the same scale, so that lengths and angles look right.
  const ratio = (right - left) / (top - bottom)
  const unit = Math.min(PLOT.width / (right - left), 260 / (top - bottom))
  const isEven = ratio >= 0.75 && ratio <= 2
  const plotWidth = isEven ? (right - left) * unit : PLOT.width
  const plotHeight = isEven ? (top - bottom) * unit : PLOT.height
  const named = lines.filter((line) => line.label)
  const across = (value: number) => ((value - left) / (right - left)) * plotWidth
  // An arrowhead that points to the left lies to the right of the last point, where the name starts.
  const gapAfter = ({ points, arrow }: (typeof named)[number]) => (arrow && points.at(-1)![0] < points.at(-2)![0] ? 18 : 8)
  const nameAt = (line: (typeof named)[number]) => across(line.points.at(-1)![0]) + gapAfter(line)
  const margin = {
    left: plotMargins(ticks, []).left,
    right: Math.max(PLOT.right, ...named.map((line) => nameAt(line) + textWidth(line.label!) + 8 - plotWidth))
  }
  const x = (value: number) => margin.left + across(value)
  const y = (value: number) => PLOT.top + ((top - value) / (top - bottom)) * plotHeight
  const width = margin.left + plotWidth + margin.right
  const height = PLOT.top + plotHeight + PLOT.bottom
  const labelY = spreadLabels(
    // Not on top of an axis or the upper grid line.
    named.map((line) => {
      const end = y(line.points.at(-1)![1])
      const free = Math.abs(end - y(0)) < 10 ? y(0) - 10 : end
      return Math.min(Math.max(free, PLOT.top + 10), PLOT.top + plotHeight - 10)
    }),
    PLOT.top + plotHeight
  )
  return (
    <div>
      <svg className="lines-view" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <text x={0} y={9}>
          {yLabel}
        </text>
        <Axes xTicks={axisTicks(left, right)} yTicks={ticks} x={x} y={y} left={margin.left} width={plotWidth} height={plotHeight} />
        <text x={margin.left + plotWidth / 2} y={height - 4} textAnchor="middle">
          {xLabel}
        </text>
        {lines.map(({ points, on, dashed, arrow }, i) => {
          // A line has at least two points, the arrowhead follows the last part.
          const [fromX, fromY] = points.at(-2)!
          const [toX, toY] = points.at(-1)!
          const angle = (Math.atan2(y(toY) - y(fromY), x(toX) - x(fromX)) * 180) / Math.PI
          return (
            <g key={i} className={`lines-line${on ? ' is-on' : ''}${dashed ? ' is-dashed' : ''}`}>
              <polyline points={points.map(([px, py]) => `${x(px)},${y(py)}`).join(' ')} />
              {arrow && <path className="lines-arrow" d="M-10-5 0 0-10 5Z" transform={`translate(${x(toX)} ${y(toY)}) rotate(${angle})`} />}
            </g>
          )
        })}
        {named.map((line, i) => (
          <g key={line.label} className={`lines-line${line.on ? ' is-on' : ''}`}>
            <text x={margin.left + nameAt(line)} y={labelY[i]} dominantBaseline="central">
              {line.label}
            </text>
          </g>
        ))}
        {groups.flatMap(({ points, on }, group) =>
          points.map(([px, py], i) => <PointMark key={`${group}-${i}`} x={x(px)} y={y(py)} group={group} on={on} />)
        )}
      </svg>
      <div className="points-legend">
        {groups.map(({ label, on }, group) => (
          <span key={label}>
            <svg width="14" height="14" viewBox="0 0 14 14">
              <PointMark x={7} y={7} group={group} on={on} />
            </svg>
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

function FigureBody({ figure }: { figure: Figure }) {
  if (figure.type === 'tree') {
    return (
      <div className="figure-trees">
        {figure.trees.map((tree, i) => {
          const root = toTreeNode(tree.root)!
          const classes = new Map<string, string>()
          for (const value of tree.on ?? []) classes.set(String(value), 'is-on')
          for (const value of tree.dim ?? []) classes.set(String(value), 'is-dim')
          return (
            <div key={i} className="figure-tree">
              {tree.title && <span className="figure-title">{tree.title}</span>}
              <TreeView
                root={root}
                label={describeTree(root)}
                classes={classes}
                notes={new Map(Object.entries(tree.labels ?? {}))}
              />
            </div>
          )
        })}
      </div>
    )
  }
  if (figure.type === 'graph') {
    return (
      <div className="figure-trees">
        {figure.graphs.map((item, i) => {
          const classes = new Map<string, string>()
          for (const node of item.on ?? []) classes.set(node, 'is-on')
          for (const node of item.dim ?? []) classes.set(node, 'is-dim')
          return (
            <div key={i} className="figure-tree">
              {item.title && <span className="figure-title">{item.title}</span>}
              <GraphView
                graph={figureGraph(item)}
                classes={classes}
                onEdges={new Set(item.onEdges)}
                notes={new Map(Object.entries(item.labels ?? {}))}
              />
            </div>
          )
        })}
      </div>
    )
  }
  if (figure.type === 'cells') {
    const widths = columnWidths(figure.rows)
    return (
      <div className="figure-rows">
        {figure.rows.map((row, i) => (
          <CellRow key={i} row={row} widths={widths} />
        ))}
      </div>
    )
  }
  if (figure.type === 'chain') return <ChainView chains={figure.chains} />
  if (figure.type === 'lines') return <LinesView {...figure} />
  if (figure.type === 'points') return <PointsView {...figure} />
  if (figure.type === 'steps') {
    return (
      <div className="figure-steps">
        {figure.steps.map((step, i) => {
          const at = step.mark ? step.text.indexOf(step.mark) : -1
          return (
            <div key={i} className="figure-steps-row">
              <span className="figure-steps-equals">{i > 0 ? '=' : ''}</span>
              <code className="figure-steps-text">
                {at === -1 ? (
                  step.text
                ) : (
                  <>
                    {step.text.slice(0, at)}
                    <mark>{step.mark}</mark>
                    {step.text.slice(at + step.mark!.length)}
                  </>
                )}
              </code>
              {step.note && <span className="figure-note">{renderInline(step.note)}</span>}
            </div>
          )
        })}
      </div>
    )
  }
  if (figure.type === 'stack') {
    return (
      <div className="figure-stack">
        {figure.items.map((item, i) => (
          <div key={i} className="figure-stack-row">
            <span className={marked('figure-cell', item.on)}>{item.text}</span>
            {item.note && <span className="figure-note">{renderInline(item.note)}</span>}
          </div>
        ))}
      </div>
    )
  }
  return (
    <div className="figure-flow">
      {figure.steps.map((step, i) => (
        <div key={i} className="figure-flow-step">
          <span className="figure-ask">{step.ask}</span>
          <span className="figure-arrow">{figure.yes} →</span>
          <span className={marked('figure-cell', step.on)}>{step.then}</span>
          {(figure.otherwise || i < figure.steps.length - 1) && <span className="figure-arrow figure-down">{figure.no} ↓</span>}
        </div>
      ))}
      {figure.otherwise && <span className="figure-cell">{figure.otherwise}</span>}
    </div>
  )
}

/** The picture is described by `alt`, its parts are hidden from screen readers. */
export function LessonFigure({ figure }: { figure: Figure }) {
  return (
    <figure className="lesson-figure">
      <div className="figure-body" role="img" aria-label={figure.alt}>
        <FigureBody figure={figure} />
      </div>
      {figure.caption && <figcaption>{renderInline(figure.caption)}</figcaption>}
    </figure>
  )
}
