function run(mod, testCase) {
  testCase("shelfAllowance([[5, 3], [2, 8], [4, 4]], 4)", () => mod.shelfAllowance([[5, 3], [2, 8], [4, 4]], 4), [3, 0]);
  testCase("shelfAllowance([[0, 0], [1, 1]], 3)", () => mod.shelfAllowance([[0, 0], [1, 1]], 3), [2, 0]);
  testCase("shelfAllowance([], 2)", () => mod.shelfAllowance([], 2), [0, 0]);
  testCase("shelfAllowance([[1, 8], [1, 9]], 5)", () => mod.shelfAllowance([[1, 8], [1, 9]], 5), [0, 3]);
  testCase("shelfAllowance([[2, 2], [5, 4]], 4)", () => mod.shelfAllowance([[2, 2], [5, 4]], 4), [5, 0]);
  testCase("shelfAllowance([[0, 0], [4, 4]], 2)", () => mod.shelfAllowance([[0, 0], [4, 4]], 2), [0, 0]);
  testCase("shelfAllowance([[5, 1], [9, 0]], 3)", () => mod.shelfAllowance([[5, 1], [9, 0]], 3), [1, 0]);
}
