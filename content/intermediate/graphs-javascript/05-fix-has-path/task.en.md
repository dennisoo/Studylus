`hasPath(graph, start, goal)` should return `true` if a path leads from `start` to `goal`, otherwise `false`. From every node there is a path to itself. `graph` is a `Map` from each node to the array of its neighbors.

The function uses a depth-first search, but it is broken. In this graph it says that there is no path from `a` to `d`:

```figure
{"type":"graph","alt":"A graph with the edges a–b, a–c and c–d. The path from a over c to d is highlighted. b is a dead end.","caption":"From `a` to `d`: `b` is a dead end, but `c` leads to the goal.","graphs":[{"edges":[["a","b"],["a","c"],["c","d"]],"on":["a","c","d"],"onEdges":[1,2]}]}
```

Find out why and fix it. The tab **Steps** helps: watch which nodes the search never visits.
