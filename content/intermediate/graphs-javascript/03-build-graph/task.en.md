Write `buildGraph(edges)`. `edges` is an array of pairs such as `["a", "b"]`, and every connection works in **both** directions. Return the adjacency list: a `Map` from each node to the array of its neighbors, in the order in which the edges name them.

```figure
{"type":"graph","alt":"A graph with the edges a–b and a–c.","caption":"`[[\"a\", \"b\"], [\"a\", \"c\"]]` as a picture. `a` has two neighbors, `b` and `c` have one.","graphs":[{"edges":[["a","b"],["a","c"]]}]}
```

No edge appears twice, and no node is connected to itself.
