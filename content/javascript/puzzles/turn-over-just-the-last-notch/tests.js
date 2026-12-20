function run(mod, testCase) {
  testCase("winningNotches([[0, 3], [0, 4]], [3, 0], [3, 1])", () => mod.winningNotches([[0, 3], [0, 4]], [3, 0], [3, 1]), [1, 0]);
  testCase("winningNotches([[2, 2]], [5, 2], [5, 3])", () => mod.winningNotches([[2, 2]], [5, 2], [5, 3]), [1]);
  testCase("winningNotches([], [4, 0], [4, 2])", () => mod.winningNotches([], [4, 0], [4, 2]), []);
  testCase("winningNotches([[0, 0], [1, 1], [9, 9]], [3, 0], [2, 1])", () => mod.winningNotches([[0, 0], [1, 1], [9, 9]], [3, 0], [2, 1]), [1, 0, 0]);
  testCase("winningNotches([[2, 4]], [3, 1], [3, 2])", () => mod.winningNotches([[2, 4]], [3, 1], [3, 2]), [1]);
  testCase("winningNotches([[0, 10]], [2, 0], [2, 0])", () => mod.winningNotches([[0, 10]], [2, 0], [2, 0]), [0]);
}
