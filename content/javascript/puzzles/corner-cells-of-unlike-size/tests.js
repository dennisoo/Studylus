function run(mod, testCase) {
  testCase("orderedEdges([[0, 1, 0], [4, 0, 2], [0, 3, 0]])", () => mod.orderedEdges([[0, 1, 0], [4, 0, 2], [0, 3, 0]]), [3, 0, 0]);
  testCase("orderedEdges([[1, 1], [1, 1]])", () => mod.orderedEdges([[1, 1], [1, 1]]), []);
  testCase("orderedEdges([])", () => mod.orderedEdges([]), []);
  testCase("orderedEdges([[0, 0, 0], [0, 0, 0], [0, 0, 0]])", () => mod.orderedEdges([[0, 0, 0], [0, 0, 0], [0, 0, 0]]), []);
  testCase("orderedEdges([[0, -4, 0], [-1, 0, -3], [0, -2, 0]])", () => mod.orderedEdges([[0, -4, 0], [-1, 0, -3], [0, -2, 0]]), [3, 0, 0]);
  testCase("orderedEdges([[8, 1, 9], [4, 5, 2], [6, 3, 7]])", () => mod.orderedEdges([[8, 1, 9], [4, 5, 2], [6, 3, 7]]), [3, 0, 0]);
  testCase("orderedEdges([[0, 3, 0], [4, 0, 1], [0, 2, 0]])", () => mod.orderedEdges([[0, 3, 0], [4, 0, 1], [0, 2, 0]]), []);
}
