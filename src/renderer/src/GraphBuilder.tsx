import { type ReactNode, useState } from 'react'
import type { LanguageRuntime } from '../../languages/runtime'
import { describeGraph, type Neighbors, toGraph } from '../../shared/graph'
import type { Messages } from '../../shared/i18n'
import { CodeBlock } from './CodeBlock'
import { GraphView } from './GraphView'

const NAMES = [...'abcdefghijkl']

interface Draft {
  nodes: string[]
  edges: [string, string][]
  oneWay: boolean
}

const EXAMPLE: Draft = {
  nodes: ['a', 'b', 'c', 'd', 'e'],
  edges: [['a', 'b'], ['a', 'c'], ['b', 'd'], ['c', 'd'], ['d', 'e']],
  oneWay: false
}

function neighborsOf({ nodes, edges, oneWay }: Draft): Neighbors {
  const neighbors = new Map(nodes.map((node) => [node, [] as string[]]))
  for (const [from, to] of edges) {
    neighbors.get(from)!.push(to)
    if (!oneWay) neighbors.get(to)!.push(from)
  }
  return neighbors
}

/** Adds the connection, or removes it if it is already there. */
function toggleEdge(draft: Draft, from: string, to: string): Draft {
  const others = draft.edges.filter(([a, b]) => !((a === from && b === to) || (!draft.oneWay && a === to && b === from)))
  return { ...draft, edges: others.length < draft.edges.length ? others : [...others, [from, to]] }
}

interface GraphBuilderProps {
  t: Messages
  language: LanguageRuntime
  /** See graphCall of an exercise. */
  call: string
  busy: boolean
  /** Gets the code that creates the graph and calls the function with it. */
  onRun(graphCode: string): void
  /** The steps of the last run. They replace the builder until the learner goes back to it. */
  children: ReactNode
}

export function GraphBuilder({ t, language, call, busy, onRun, children }: GraphBuilderProps) {
  const [draft, setDraft] = useState(EXAMPLE)
  const [selected, setSelected] = useState<string>()
  const [chosen, setChosen] = useState({ start: 'a', goal: 'e' })
  const { nodes, oneWay } = draft

  if (children) return children

  const neighbors = neighborsOf(draft)
  const graph = toGraph(neighbors)
  // Connections both ways look like an undirected graph, so the arrows are set explicitly.
  if (oneWay) for (const edge of graph.edges) edge.arrow ??= 'both'
  const role = (name: 'start' | 'goal') => (nodes.includes(chosen[name]) ? chosen[name] : nodes[0])
  const expression = call.replace(/\{(start|goal)\}/g, (_, name: 'start' | 'goal') => `"${role(name)}"`)
  // Without nodes there is no start or goal to call the function with.
  const code = `${language.formatGraph(neighbors)}\n${nodes.length > 0 ? `${language.formatPrintExample(expression)}\n` : ''}`
  const freeName = NAMES.find((name) => !nodes.includes(name))

  function select(node: string) {
    if (selected !== undefined && selected !== node) setDraft(toggleEdge(draft, selected, node))
    setSelected(selected === undefined ? node : undefined)
  }

  function remove() {
    setDraft({
      ...draft,
      nodes: nodes.filter((node) => node !== selected),
      edges: draft.edges.filter((edge) => !edge.includes(selected!))
    })
    setSelected(undefined)
  }

  return (
    <div className="steps">
      <div className="steps-bar">
        <button type="button" className="btn btn-small" disabled={!freeName} onClick={() => setDraft({ ...draft, nodes: [...nodes, freeName!] })}>
          {t.graph.addNode}
        </button>
        <button type="button" className="btn btn-small" disabled={!selected} onClick={remove}>
          {t.graph.removeNode}
        </button>
        <button
          type="button"
          className="btn btn-small"
          disabled={nodes.length === 0}
          onClick={() => {
            setDraft({ ...draft, nodes: [], edges: [] })
            setSelected(undefined)
          }}
        >
          {t.graph.clear}
        </button>
        <label className="graph-choice">
          <input
            type="checkbox"
            checked={oneWay}
            // Two opposite arrows become one connection.
            onChange={() =>
              setDraft({
                ...draft,
                oneWay: !oneWay,
                edges: draft.edges.filter(([a, b], i) => !draft.edges.slice(0, i).some(([c, d]) => a === d && b === c))
              })
            }
          />
          {t.graph.oneWay}
        </label>
        {(['start', 'goal'] as const)
          .filter((name) => call.includes(`{${name}}`))
          .map((name) => (
            <label key={name} className="graph-choice">
              {t.graph[name]}
              <select value={role(name)} onChange={(event) => setChosen({ ...chosen, [name]: event.target.value })}>
                {nodes.map((node) => (
                  <option key={node}>{node}</option>
                ))}
              </select>
            </label>
          ))}
        <button type="button" className="btn btn-small btn-primary" disabled={busy || nodes.length === 0} onClick={() => onRun(code)}>
          {t.steps.show}
        </button>
      </div>
      <div className="graph-builder">
        <div className="graph-builder-canvas">
          <p className="tests-empty" role="status">
            {selected ? t.graph.selectedHint(selected) : t.graph.hint}
          </p>
          {nodes.length > 0 && (
            <GraphView
              graph={graph}
              label={t.steps.graphLabel(describeGraph(graph))}
              selected={selected}
              selectLabel={t.graph.nodeLabel}
              onSelect={select}
            />
          )}
        </div>
        <div>
          <div className="section-label">{t.graph.codeLabel}</div>
          <CodeBlock code={code} language={language.id} />
        </div>
      </div>
    </div>
  )
}
