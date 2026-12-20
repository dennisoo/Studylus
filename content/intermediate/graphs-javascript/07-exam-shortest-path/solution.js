function shortestPath(graph, start, goal) {
  const cameFrom = new Map([[start, null]]);
  const queue = [start];
  while (queue.length > 0) {
    const node = queue.shift();
    if (node === goal) {
      break;
    }
    for (const neighbor of graph.get(node)) {
      if (!cameFrom.has(neighbor)) {
        cameFrom.set(neighbor, node);
        queue.push(neighbor);
      }
    }
  }
  if (!cameFrom.has(goal)) {
    return null;
  }
  const path = [goal];
  while (path.at(-1) !== start) {
    path.push(cameFrom.get(path.at(-1)));
  }
  return path.reverse();
}
