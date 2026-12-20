import { type ReactNode, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { describeTree, findPositions, findReads, findTables, findTrees, layoutTree } from '../../shared/figure'
import { describeGraph, findGraphs, readGraphs } from '../../shared/graph'
import type { Messages } from '../../shared/i18n'
import type { Trace, TraceObject, TraceStep, TraceValue } from '../../shared/trace'
import { GraphView } from './GraphView'
import { TreeView } from './LessonFigure'
import { renderInline } from './TaskText'

interface StepViewProps {
  t: Messages
  /** undefined: nothing recorded for the current code. null: the recording failed. */
  trace: Trace | null | undefined
  /** The recorded code. It tells which variables are positions in a list. */
  code: string
  index: number
  busy: boolean
  caseNames: string[]
  /** null: the program itself. */
  target: string | null
  onTargetChange(target: string | null): void
  onRecord(): void
  onIndexChange(index: number): void
  hideTargetSelector?: boolean
  hideStepButtons?: boolean
  emptyMessage?: string
  stepNote?: string
  /** Further buttons at the start of the bar. */
  actions?: ReactNode
}

export function StepView({
  t,
  trace,
  code,
  index,
  busy,
  caseNames,
  target,
  onTargetChange,
  onRecord,
  onIndexChange,
  hideTargetSelector = false,
  hideStepButtons = false,
  emptyMessage,
  stepNote,
  actions
}: StepViewProps) {
  const steps = trace?.steps ?? []
  const graphs = useMemo(() => (trace ? findGraphs(trace) : new Set<number>()), [trace])
  const tables = useMemo(() => (trace ? findTables(trace) : new Set<number>()), [trace])
  const step = steps[index]
  const isLast = index === steps.length - 1
  const reads = useMemo(() => {
    if (!step) return new Set<string>()
    // Lists that a graph replaces have no place to outline.
    const hidden = new Set(readGraphs(step, graphs, code).flatMap(({ lists }) => [...lists]))
    return new Set([...findReads(step, code)].filter((cell) => !hidden.has(Number(cell.split(':')[0]))))
  }, [step, graphs, code])

  return (
    <div className="steps">
      {(!hideTargetSelector || step || actions) && (
        <div className="steps-bar">
          {actions}
          {!hideTargetSelector && (
            <>
              <select
                aria-label={t.steps.targetLabel}
                value={target === null ? '' : `case:${target}`}
                disabled={busy}
                onChange={(event) => onTargetChange(event.target.value === '' ? null : event.target.value.slice(5))}
              >
                {caseNames.map((name) => (
                  <option key={name} value={`case:${name}`}>
                    {name}
                  </option>
                ))}
                <option value="">{t.steps.wholeProgram}</option>
              </select>
              <button type="button" className="btn btn-small" disabled={busy} onClick={onRecord}>
                {t.steps.show}
              </button>
            </>
          )}
          {step && (
            <>
              {!hideStepButtons && (
                <button type="button" className="btn btn-small" disabled={index === 0} onClick={() => onIndexChange(index - 1)}>
                  {t.steps.back}
                </button>
              )}
              <input
                type="range"
                aria-label={t.steps.sliderLabel}
                aria-valuetext={t.steps.position(index + 1, steps.length)}
                min={0}
                max={steps.length - 1}
                value={index}
                onChange={(event) => onIndexChange(event.target.valueAsNumber)}
              />
              {!hideStepButtons && (
                <button type="button" className="btn btn-small" disabled={isLast} onClick={() => onIndexChange(index + 1)}>
                  {t.steps.next}
                </button>
              )}
              <span className="steps-position">{t.steps.position(index + 1, steps.length)}</span>
            </>
          )}
        </div>
      )}

      {trace === undefined && (
        <p className="tests-empty">{busy ? t.steps.recording : (emptyMessage ?? t.steps.empty)}</p>
      )}
      {trace === null && <p className="tests-empty">{t.steps.failed}</p>}
      {trace && !step && <p className="tests-empty">{trace.error ?? t.steps.nothing}</p>}
      {trace && step && (
        <>
          <p className="steps-caption" role="note">
            {describe(step, t)}
            {reads.size > 0 && ` ${t.steps.lineReads}`}
            {isLast && trace.truncated && ` ${t.steps.truncated}`}
            {isLast && trace.error && <span className="test-message"> {trace.error}</span>}
          </p>
          {stepNote && <p className="steps-note">{renderInline(stepNote)}</p>}
          <Diagram t={t} code={code} graphs={graphs} tables={tables} reads={reads} step={step} previous={steps[index - 1]} />
        </>
      )}
    </div>
  )
}

/** Tree nodes are named by their value, because that is what the picture shows. */
function refNames(step: TraceStep): Map<number, string> {
  const names = new Map(step.objects.map((object) => [object.id, nameOf(object)]))
  const types = new Map(step.objects.map((object) => [object.id, object.type]))
  for (const { node } of findTrees(step.objects).flatMap((root) => layoutTree(root))) {
    names.set(Number(node.key), `${types.get(Number(node.key))} (${node.text})`)
  }
  return names
}

const widestRow = (rows: TraceObject[]) => rows.reduce<TraceValue[]>((widest, { items }) => (items!.length > widest.length ? items! : widest), [])

const nameOf = (object: TraceObject) => `${object.type} ${object.id}`

function describe(step: TraceStep, t: Messages): string {
  if (step.event === 'line') return t.steps.lineNext(step.line)
  if (step.event === 'end') return t.steps.programEnd
  const value = step.returned!
  const text = value.text ?? refNames(step).get(value.ref!) ?? '…'
  return t.steps.returns(step.stack.at(-1)!.name, text)
}

interface DiagramProps {
  t: Messages
  code: string
  /** Ids of the objects to draw as a graph. */
  graphs: ReadonlySet<number>
  /** Ids of the lists to draw as a table. */
  tables: ReadonlySet<number>
  /** See findReads. */
  reads: ReadonlySet<string>
  step: TraceStep
  previous: TraceStep | undefined
}

function Diagram({ t, code, graphs, tables, reads, step, previous }: DiagramProps) {
  const container = useRef<HTMLDivElement>(null)
  const names = refNames(step)
  const trees = findTrees(step.objects)
  const treeNodes = new Set(trees.flatMap((root) => layoutTree(root)).map(({ node }) => Number(node.key)))
  const treeClasses = new Map<string, string>()
  const treeNotes = new Map<string, string>()
  for (const id of treeNodes) {
    const now = step.objects.find((object) => object.id === id)
    const before = previous?.objects.find((object) => object.id === id)
    if (previous && JSON.stringify(now) !== JSON.stringify(before)) treeClasses.set(String(id), 'is-changed')
  }
  // Waiting calls only mark their node. The names in the picture belong to the active call.
  step.stack.forEach((frame, depth) => {
    const isTop = depth === step.stack.length - 1
    for (const [name, item] of frame.variables) {
      if (item.ref === undefined || !treeNodes.has(item.ref)) continue
      const key = String(item.ref)
      treeClasses.set(key, isTop ? 'is-on' : 'is-waiting')
      if (isTop) treeNotes.set(key, treeNotes.has(key) ? `${treeNotes.get(key)}, ${name}` : name)
    }
  })
  const drawnGraphs = readGraphs(step, graphs, code)
  const drawnTables = step.objects
    .filter((object) => tables.has(object.id) && object.items!.length > 0)
    .map(({ id, items }) => ({ id, rows: items!.map(({ ref }) => step.objects.find((row) => row.id === ref)!) }))
  const hidden = new Set([
    ...treeNodes,
    ...drawnGraphs.flatMap(({ id, lists }) => [id, ...lists]),
    ...drawnTables.flatMap(({ id, rows }) => [id, ...rows.map((row) => row.id)])
  ])
  // Names of position variables like `low` or `i`, by list and position. Only the active call counts.
  const positions = new Map<number, string[][]>()
  const columns = new Map<number, string[][]>()
  const active = step.stack.at(-1)?.variables ?? []
  for (const [list, names] of useMemo(() => findPositions(code), [code])) {
    const ref = active.find(([name]) => name === list.replace('[]', ''))?.[1].ref
    const object = step.objects.find((item) => item.id === ref)
    if (!object?.ordered || !object.items) continue
    const table = list.endsWith('[]') ? drawnTables.find(({ id }) => id === object.id) : undefined
    if (list.endsWith('[]') && !table) continue
    const target = table ? columns : positions
    const marks = target.get(object.id) ?? (table ? widestRow(table.rows) : object.items).map(() => [])
    for (const [name, item] of active) {
      if (names.has(name) && /^\d+$/.test(item.text ?? '')) {
        const at = marks[Number(item.text)]
        if (at && !at.includes(name)) at.push(name)
      }
    }
    target.set(object.id, marks)
  }
  const [arrows, setArrows] = useState<string[]>([])

  useLayoutEffect(() => {
    const element = container.current!
    const draw = () => {
      const origin = element.getBoundingClientRect()
      const paths: string[] = []
      // Arrows start at variables only. Inside objects the label is enough, more lines would cover the text.
      for (const from of element.querySelectorAll<HTMLElement>('[data-variables] [data-ref]')) {
        const to = element.querySelector(`[data-object="${from.dataset.ref}"]`)
        if (!to) continue
        const a = from.getBoundingClientRect()
        const b = to.getBoundingClientRect()
        const [x1, y1] = [a.right - origin.left, a.top + a.height / 2 - origin.top]
        const [x2, y2] = [b.left - origin.left, b.top + 11 - origin.top]
        const bend = Math.max(16, Math.abs(x2 - x1) / 2)
        paths.push(`M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2 - 2} ${y2}`)
      }
      setArrows(paths)
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(element)
    return () => observer.disconnect()
  }, [step])

  // Highlights what is new or different since the previous step.
  const changed = (now: unknown, before: unknown) =>
    previous !== undefined && JSON.stringify(now) !== JSON.stringify(before) ? 'trace-value is-changed' : 'trace-value'

  const readClass = (id: number, i: number) => (reads.has(`${id}:${i}`) ? ' is-read' : '')

  const value = (item: TraceValue) =>
    item.ref === undefined ? (
      <code>{item.text}</code>
    ) : (
      <code data-ref={item.ref} className="trace-ref">
        {names.get(item.ref) ?? '…'}
      </code>
    )

  return (
    <div className="diagram-scroll" tabIndex={0} role="group" aria-label={t.steps.diagramLabel}>
      <div className="diagram" ref={container}>
        <svg className="diagram-arrows" aria-hidden="true">
          <defs>
            <marker id="arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 6 3 0 6Z" fill="currentColor" />
            </marker>
          </defs>
          {arrows.map((path, i) => (
            <path key={i} d={path} fill="none" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arrow)" />
          ))}
        </svg>

        <div className="diagram-column" data-variables>
          {step.stack.length > 1 && (
            <div className="stack-heading">{t.steps.callStackHeading(step.stack.length)}</div>
          )}
          {step.stack.map((frame, depth) => {
            const before = previous?.stack[depth]
            const old = before?.name === frame.name ? new Map(before.variables) : undefined
            const isTop = depth === step.stack.length - 1
            const indentPx = step.stack.length > 1 ? Math.min(depth, 5) * 8 : 0
            const returnLabel =
              isTop && step.event === 'return' && step.returned
                ? t.steps.frameReturning(
                    step.returned.text ?? names.get(step.returned.ref!) ?? '…'
                  )
                : null
            return (
              <section
                key={depth}
                className={isTop ? 'trace-box is-active' : 'trace-box is-waiting'}
                style={indentPx > 0 ? { marginLeft: `${indentPx}px` } : undefined}
              >
                <h3 className="trace-frame-head">
                  <span className="trace-frame-title">
                    {step.stack.length > 1 && <span className="trace-frame-depth">#{depth + 1}</span>}
                    {frame.name === '<module>' ? t.steps.mainProgram : frame.name}
                  </span>
                  {step.stack.length > 1 && (
                    <span className={isTop ? 'trace-frame-badge is-active' : 'trace-frame-badge'}>
                      {isTop
                        ? returnLabel ?? t.steps.frameActive
                        : frame.line !== undefined
                          ? t.steps.frameWaiting(frame.line)
                          : ''}
                    </span>
                  )}
                </h3>
                {frame.variables.length === 0 && <p className="trace-none">{t.steps.noVariables}</p>}
                {frame.variables.map(([name, item]) => (
                  <div key={name} className={changed(item, old?.get(name))}>
                    <code>{name}</code>
                    {value(item)}
                  </div>
                ))}
              </section>
            )
          })}
        </div>

        <div className="diagram-column">
          {trees.map((root) => (
            <TreeView
              key={root.key}
              root={root}
              label={t.steps.treeLabel(describeTree(root))}
              classes={treeClasses}
              notes={treeNotes}
            />
          ))}
          {drawnGraphs.map(({ id, graph, marks }) => (
            <section key={id} className="trace-box trace-graph" data-object={id}>
              <h3>{names.get(id)}</h3>
              <GraphView
                graph={graph}
                label={t.steps.graphLabel(describeGraph(graph))}
                classes={marks.classes}
                onEdges={marks.onEdges}
                notes={new Map([...marks.names].map(([node, variables]) => [node, variables.join(', ')]))}
              />
              {(marks.waiting.length > 0 || marks.seen.length > 0 || marks.waitingCalls) && (
                <p className="graph-legend">
                  {(marks.waiting.length > 0 || marks.waitingCalls) && (
                    <span className="is-waiting">
                      {[...marks.waiting, ...(marks.waitingCalls ? [t.steps.graphWaitingCalls] : [])].join(', ')}
                    </span>
                  )}
                  {marks.seen.length > 0 && <span className="is-seen">{marks.seen.join(', ')}</span>}
                </p>
              )}
            </section>
          ))}
          {drawnTables.map(({ id, rows }) => (
            <section key={id} className="trace-box trace-table" data-object={id}>
              <h3>{names.get(id)}</h3>
              <table>
                <thead>
                  <tr>
                    <td />
                    {widestRow(rows).map((_, i) => (
                      <th key={i} scope="col">
                        {i}
                        <small className="trace-position">{columns.get(id)?.[i]?.join(', ')}</small>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={row.id} data-object={row.id}>
                      <th scope="row">
                        <small className="trace-position">{positions.get(id)?.[i]?.join(', ')}</small> {i}
                      </th>
                      {row.items!.map((item, j) => (
                        <td key={j} className={changed(item, previous?.objects.find((old) => old.id === row.id)?.items?.[j]) + readClass(row.id, j)}>
                          <code>{item.text}</code>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
          {step.objects.filter((object) => !hidden.has(object.id)).map((object) => {
            const old = previous?.objects.find((other) => other.id === object.id)
            return (
              <section key={object.id} className="trace-box" data-object={object.id}>
                <h3>{nameOf(object)}</h3>
                <div className={object.items ? 'trace-items' : undefined}>
                  {object.items?.map((item, i) => (
                    <div key={i} className={changed(item, old?.items?.[i]) + readClass(object.id, i)}>
                      {object.ordered && <small>{i}</small>}
                      {value(item)}
                      {positions.has(object.id) && (
                        <small className="trace-position">{positions.get(object.id)![i]!.join(', ')}</small>
                      )}
                    </div>
                  ))}
                  {object.pairs?.map(([key, item], i) => (
                    <div key={i} className={changed([key, item], old?.pairs?.[i])}>
                      {value(key)}
                      {value(item)}
                    </div>
                  ))}
                  {object.attributes?.map(([name, item], i) => (
                    <div key={name} className={changed(item, old?.attributes?.[i]?.[1])}>
                      <code>{name}</code>
                      {value(item)}
                    </div>
                  ))}
                </div>
                {!object.more && !(object.items ?? object.pairs ?? object.attributes)?.length && (
                  <p className="trace-none">{t.steps.emptyObject}</p>
                )}
                {object.more && <p className="trace-none">{t.steps.more(object.more)}</p>}
              </section>
            )
          })}
        </div>

        {step.output && (
          <section className="trace-box trace-output">
            <h3>{t.bottom.outputTab}</h3>
            <samp>{step.output}</samp>
          </section>
        )}
      </div>
    </div>
  )
}
