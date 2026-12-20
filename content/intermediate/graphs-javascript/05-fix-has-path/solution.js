function hasPath(graph, start, goal) {
  const seen = new Set();

  function search(node) {
    if (node === goal) {
      return true;
    }
    seen.add(node);
    for (const neighbor of graph.get(node)) {
      if (!seen.has(neighbor) && search(neighbor)) {
        return true;
      }
    }
    return false;
  }

  return search(start);
}
