function run(mod, testCase) {
  testCase("receipts([[1, 2]], [2, 2, 1])", () => mod.receipts([[1, 2]], [2, 2, 1]), 2);
  testCase("receipts([[1, 2]], [2, 1, 1, 2])", () => mod.receipts([[1, 2]], [2, 1, 1, 2]), 1);
  testCase("receipts([], [1])", () => mod.receipts([], [1]), 0);
  testCase("receipts([[1, 2], [3, 4]], [3, 3, 2, 4, 1])", () => mod.receipts([[1, 2], [3, 4]], [3, 3, 2, 4, 1]), 4);
  testCase("receipts([[0, 0]], [0, 0, 0])", () => mod.receipts([[0, 0]], [0, 0, 0]), 2);
  testCase("receipts([[1, 2]], [])", () => mod.receipts([[1, 2]], []), 0);
  testCase("receipts([[1, 2]], [9, 1])", () => mod.receipts([[1, 2]], [9, 1]), 0);
}
