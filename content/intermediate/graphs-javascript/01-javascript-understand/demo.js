const graph = new Map([
  ["a", ["b", "c", "e"]],
  ["b", ["a", "d"]],
  ["c", ["a", "d"]],
  ["d", ["b", "c"]],
  ["e", ["a"]],
]);
const seen = new Set();

function visit(node) {
  seen.add(node);
  console.log(node);
  for (const neighbor of graph.get(node)) {
    if (!seen.has(neighbor)) {
      visit(neighbor);
    }
  }
}

visit("a");
