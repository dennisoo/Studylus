function run(mod, testCase) {
  testCase("panelRanks(4, [[0, 2], [3, 0]], [0, 3, 1])", () => mod.panelRanks(4, [[0, 2], [3, 0]], [0, 3, 1]), [3, 0, 1]);
  testCase("panelRanks(5, [[3, 1], [1, 4]], [3, 4, 3])", () => mod.panelRanks(5, [[3, 1], [1, 4]], [3, 4, 3]), [4, 3, 4]);
  testCase("panelRanks(0, [], [])", () => mod.panelRanks(0, [], []), []);
  testCase("panelRanks(1, [[0, 0], [0, 0]], [0])", () => mod.panelRanks(1, [[0, 0], [0, 0]], [0]), [0]);
  testCase("panelRanks(6, [[5, 1], [0, 4], [4, 2]], [5, 0, 4, 2, 2])", () => mod.panelRanks(6, [[5, 1], [0, 4], [4, 2]], [5, 0, 4, 2, 2]), [0, 2, 5, 3, 3]);
  testCase("panelRanks(3, [[0, 1]], [1, 0, 2])", () => mod.panelRanks(3, [[0, 1]], [1, 0, 2]), [0, 1, 2]);
  testCase("panelRanks(3, [], [2, 0])", () => mod.panelRanks(3, [], [2, 0]), [2, 0]);
}
