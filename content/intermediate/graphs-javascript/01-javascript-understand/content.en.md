## A Map of arrays

In JavaScript, an adjacency list fits well into a `Map`: each node is a key, and its value is the array of neighbors.

```js
const graph = new Map([
  ["a", ["b", "c"]],
  ["b", ["a"]],
  ["c", ["a"]],
  ["d", []],
]);
console.log(graph.get("a").join(" "));
console.log(graph.get("a").includes("c"));
console.log(graph.size);
```

Output:

```text
b c
true
4
```

`d` has no neighbors, but it still needs an entry with an empty array. Otherwise `graph.get("d")` returns `undefined`, and looping over `undefined` throws a `TypeError`.

A plain object such as `{ a: ["b", "c"] }` is also common. But it turns number keys into text, so `1` becomes `"1"`. A `Map` keeps numbers as numbers.

## From edges to neighbors

Data often arrives as an array of pairs. Create the empty array first if a node is new:

```js
const graph = new Map();
for (const [a, b] of [["a", "b"], ["b", "c"]]) {
  if (!graph.has(a)) graph.set(a, []);
  if (!graph.has(b)) graph.set(b, []);
  graph.get(a).push(b);
  graph.get(b).push(a);
}
for (const [node, neighbors] of graph) {
  console.log(node, neighbors.join(" "));
}
```

Output:

```text
a b
b a c
c b
```

Each edge is added on both sides, because this graph is undirected. For a directed graph, leave out the last `push`, but keep both entries.

## Queue, stack, and seen

- The waiting nodes of a breadth-first search go into an array with `push()` and `shift()`. For large graphs, remember the front position instead of calling `shift()`, as shown in *Stacks & queues*.
- A depth-first search uses recursion, or an array as a stack with `push()` and `pop()`.
- The seen nodes go into a `Set`. `seen.has(node)` stays fast however many nodes there are. `includes` on an array looks at one node after the other.

Mark a node as soon as you put it into the queue. If you wait until you take it out, two neighbors can add the same node twice.

## Depth first with recursion

The step-by-step example after this text visits a neighbor completely before it looks at the next one:

```figure
{"type":"graph","alt":"A graph with a connected to b, c and e, and d connected to b and c. The search visits a, b, d, c, e.","caption":"From `c`, nothing new is left. The search goes back to `a` and finds `e`.","graphs":[{"edges":[["a","b"],["a","c"],["a","e"],["b","d"],["c","d"]],"labels":{"a":"1st","b":"2nd","d":"3rd","c":"4th","e":"5th"}}]}
```

Recursion that goes too deep ends with an error, because the call stack is full. How deep is too deep depends on the engine. For a graph with long chains, use your own stack instead.
