## A dict of lists

In Python, an adjacency list is usually a `dict`: each node is a key, and its value is the list of neighbors.

```python
graph = {
    "a": ["b", "c"],
    "b": ["a"],
    "c": ["a"],
    "d": [],
}
print(graph["a"])
print("c" in graph["a"])
print(len(graph))
```

Output:

```text
['b', 'c']
True
4
```

`d` has no neighbors, but it still needs a key with an empty list. Otherwise `graph["d"]` raises a `KeyError`.

## From edges to neighbors

Data often arrives as a list of pairs. `setdefault(key, [])` returns the list for a key and stores an empty one first if the key is missing:

```python
graph = {}
for a, b in [("a", "b"), ("b", "c")]:
    graph.setdefault(a, []).append(b)
    graph.setdefault(b, []).append(a)
print(graph)
```

Output:

```text
{'a': ['b'], 'b': ['a', 'c'], 'c': ['b']}
```

Each edge is added on both sides, because this graph is undirected. For a directed graph, leave out the second `append`, but make sure that `b` still gets a key.

`defaultdict(list)` from `collections` works too. Be careful: simply reading a missing node with `graph["x"]` adds it to the graph.

## Queue, stack, and seen

- The waiting nodes of a breadth-first search go into a `deque`, because `popleft()` is fast.
- A depth-first search uses recursion, or a `list` as a stack with `pop()`.
- The seen nodes go into a `set`. There, `node in seen` is O(1) on average. In a list, Python would have to look at one node after the other.

Mark a node as soon as you put it into the queue. If you wait until you take it out, two neighbors can add the same node twice.

## Depth first with recursion

The step-by-step example after this text visits a neighbor completely before it looks at the next one:

```figure
{"type":"graph","alt":"A graph with a connected to b, c and e, and d connected to b and c. The search visits a, b, d, c, e.","caption":"From `c`, nothing new is left. The search goes back to `a` and finds `e`.","graphs":[{"edges":[["a","b"],["a","c"],["a","e"],["b","d"],["c","d"]],"labels":{"a":"1st","b":"2nd","d":"3rd","c":"4th","e":"5th"}}]}
```

Python stops recursion that goes too deep: by default the limit is 1000 nested calls. For a graph with long chains, use your own stack instead.
