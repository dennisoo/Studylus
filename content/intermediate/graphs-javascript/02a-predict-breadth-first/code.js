const graph = new Map([
  ["a", ["b", "c"]],
  ["b", ["a", "d"]],
  ["c", ["a", "d", "e"]],
  ["d", ["b", "c"]],
  ["e", ["c"]],
]);
const queue = ["d"];
const seen = new Set(["d"]);
while (queue.length > 0) {
  const node = queue.shift();
  console.log(node);
  for (const neighbor of graph.get(node)) {
    if (!seen.has(neighbor)) {
      seen.add(neighbor);
      queue.push(neighbor);
    }
  }
}
