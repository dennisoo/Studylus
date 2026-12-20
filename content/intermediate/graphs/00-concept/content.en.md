## Things and connections

Ana knows Ben and Cy. Ben and Cy both know Dia, and Dia knows Eli. Draw a dot for each person and a line for each friendship, and you have a **graph**:

```figure
{"type":"graph","alt":"Five people as dots. Lines connect ana with ben and cy, ben with dia, cy with dia, and dia with eli.","graphs":[{"edges":[["ana","ben"],["ana","cy"],["ben","dia"],["cy","dia"],["dia","eli"]]}]}
```

- Each dot is a **node**.
- Each line is an **edge**. It connects two nodes.
- Nodes that are directly connected are **neighbors**. The neighbors of `dia` are `ben`, `cy` and `eli`.

Maps with streets, web pages with links, and tasks that depend on each other are graphs too. A tree is also a graph, with one special property: there is exactly one way from any node to any other. In other graphs, there can be several ways between two nodes. You may be able to walk in a circle, which is called a **cycle**. And some nodes may not be connected at all.

An edge can also work in only one direction. Friends know each other, but you can follow someone who does not follow you. Graphs with such arrows are called **directed**:

```figure
{"type":"graph","alt":"Left: ana is connected with ben and cy by plain lines. Right: arrows from ana to ben and from cy to ana.","graphs":[{"title":"Undirected: friends","edges":[["ana","ben"],["ana","cy"]]},{"title":"Directed: who follows whom","directed":true,"edges":[["ana","ben"],["cy","ana"]]}]}
```

## Storing a graph

The usual way is an **adjacency list**: for each node, store the list of its neighbors. A hash map fits well here.

```figure
{"type":"cells","alt":"Adjacency list. ana: ben, cy. ben: ana, dia. cy: ana, dia. dia: ben, cy, eli. eli: dia.","caption":"Each friendship appears twice, once for each side.","rows":[{"label":"ana","items":["ben","cy"]},{"label":"ben","items":["ana","dia"]},{"label":"cy","items":["ana","dia"]},{"label":"dia","items":["ben","cy","eli"]},{"label":"eli","items":["dia"]}]}
```

The other way is an **adjacency matrix**: a table with one row and one column per node. `1` means connected, `0` means not connected.

```figure
{"type":"cells","alt":"Adjacency matrix of the five people. Each row has a 1 in the columns of its neighbors and a 0 everywhere else.","rows":[{"label":"ana","items":[0,1,1,0,0],"on":[1,2],"above":["ana","ben","cy","dia","eli"]},{"label":"ben","items":[1,0,0,1,0],"on":[0,3]},{"label":"cy","items":[1,0,0,1,0],"on":[0,3]},{"label":"dia","items":[0,1,1,0,1],"on":[1,2,4]},{"label":"eli","items":[0,0,0,1,0],"on":[3]}]}
```

The matrix answers "are these two connected?" with a single look. But it needs a cell for every pair of nodes: a million cells for 1000 nodes, even if there are only a few edges. If each node has only a few neighbors, the adjacency list is the better choice.

## Breadth-first search: in rings

How do you visit every node you can reach? **Breadth-first search** goes outwards in rings: first all neighbors, then their neighbors, and so on. A queue holds the nodes that are still waiting:

- Put the start into the queue and mark it as seen.
- Take the node at the front. Put each neighbor that was not seen yet at the back, and mark it as seen.
- Repeat until the queue is empty.

The marks are essential. Ana knows Ben, and Ben knows Ana. Without marks, the search would go back and forth between them forever.

## Depth-first search: as far as possible

**Depth-first search** follows one way until there is nothing new, then goes back to the last node with an open way. This is what recursion does: visit a neighbor completely before looking at the next one. Instead of recursion, you can use your own stack.

```figure
{"type":"graph","alt":"Breadth first visits ana, ben, cy, dia, eli. Depth first visits ana, ben, dia, cy, eli.","caption":"The small text shows when each node is visited, starting at `ana`.","graphs":[{"title":"Breadth first","edges":[["ana","ben"],["ana","cy"],["ben","dia"],["cy","dia"],["dia","eli"]],"labels":{"ana":"1st","ben":"2nd","cy":"3rd","dia":"4th","eli":"5th"}},{"title":"Depth first","edges":[["ana","ben"],["ana","cy"],["ben","dia"],["cy","dia"],["dia","eli"]],"labels":{"ana":"1st","ben":"2nd","dia":"3rd","cy":"4th","eli":"5th"}}]}
```

With an adjacency list, both visit each reachable node once and go through its list of neighbors once. The work grows with the number of nodes plus the number of edges: **O(nodes + edges)**.

## Shortest paths

Breadth-first search finds everything that is one step away, then everything that is two steps away, and so on. So it always reaches a node on a path with the **fewest edges**. Remember for each node where you came from, and you can follow the path back from the goal to the start.

```figure
{"type":"graph","alt":"Distances from ana: ben and cy 1, dia 2, eli 3. A path from ana over ben and dia to eli is highlighted.","caption":"The small text shows the distance from `ana`. The path over `cy` would be just as short.","graphs":[{"edges":[["ana","ben"],["ana","cy"],["ben","dia"],["cy","dia"],["dia","eli"]],"on":["ana","ben","dia","eli"],"onEdges":[0,2,4],"labels":{"ana":"start","ben":"1","cy":"1","dia":"2","eli":"3"}}]}
```

Depth-first search does not promise this. It finds a path, but maybe a detour.

Edges can also have a length, such as minutes. Then the way with the fewest edges is not always the fastest:

```figure
{"type":"graph","alt":"From home to school directly takes 9 minutes. From home to the park takes 2 and from the park to school 3 minutes.","caption":"The direct edge takes 9 minutes, the way over the park only 5.","graphs":[{"edges":[["home","school",9],["home","park",2],["park","school",3]],"on":["home","park","school"],"onEdges":[1,2]}]}
```

For this you need another algorithm. A well-known one is **Dijkstra's algorithm**: it always continues with the node that has the shortest known way so far. It works as long as no length is negative.
