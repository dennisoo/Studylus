const graph = new Map([
  ["a", ["b", "c"]],
  ["b", ["a", "d"]],
  ["c", ["a", "d", "e"]],
  ["d", ["b", "c"]],
  ["e", ["c"]],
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

visit("d");
