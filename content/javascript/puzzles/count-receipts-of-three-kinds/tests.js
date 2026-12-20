function run(mod, testCase) {
  testCase("receiptStreaks([4, 8, 6, 4], [2, 3, 5])", () => mod.receiptStreaks([4, 8, 6, 4], [2, 3, 5]), [2, 0, 0]);
  testCase("receiptStreaks([3, 5, 7, 7, 5], [3, 5, 7])", () => mod.receiptStreaks([3, 5, 7, 7, 5], [3, 5, 7]), [1, 2, 1]);
  testCase("receiptStreaks([], [2, 3, 5])", () => mod.receiptStreaks([], [2, 3, 5]), [0, 0, 0]);
  testCase("receiptStreaks([2, 0, 2], [2, 3, 5])", () => mod.receiptStreaks([2, 0, 2], [2, 3, 5]), [2, 0, 0]);
  testCase("receiptStreaks([2, 4, 7, 3, 9], [2, 3, 7])", () => mod.receiptStreaks([2, 4, 7, 3, 9], [2, 3, 7]), [1, 1, 1]);
  testCase("receiptStreaks([2, 2, 3, 2], [2, 2, 3])", () => mod.receiptStreaks([2, 2, 3, 2], [2, 2, 3]), [0, 0, 1]);
  testCase("receiptStreaks([0, 0], [1, 2, 3])", () => mod.receiptStreaks([0, 0], [1, 2, 3]), [0, 0, 0]);
}
