function countGroups(graph) {
  const seen = new Set();
  let groups = 0;
  for (const start of graph.keys()) {
    if (seen.has(start)) {
      continue;
    }
    groups += 1;
    seen.add(start);
    const stack = [start];
    while (stack.length > 0) {
      const node = stack.pop();
      for (const neighbor of graph.get(node)) {
        if (!seen.has(neighbor)) {
          seen.add(neighbor);
          stack.push(neighbor);
        }
      }
    }
  }
  return groups;
}
