function run(mod, testCase) {
  testCase("splitReceipts([6, 3, 4, 5, 0], 2, 3)", () => mod.splitReceipts([6, 3, 4, 5, 0], 2, 3), [2, 2]);
  testCase("splitReceipts([8, 4, 0], 4, 4)", () => mod.splitReceipts([8, 4, 0], 4, 4), [3, 0]);
  testCase("splitReceipts([], 2, 3)", () => mod.splitReceipts([], 2, 3), [0, 0]);
  testCase("splitReceipts([5, 7], 2, 3)", () => mod.splitReceipts([5, 7], 2, 3), [0, 0]);
  testCase("splitReceipts([12, 12, 0], 4, 6)", () => mod.splitReceipts([12, 12, 0], 4, 6), [1, 2]);
  testCase("splitReceipts([0, 6, 9, 10], 6, 3)", () => mod.splitReceipts([0, 6, 9, 10], 6, 3), [2, 1]);
  testCase("splitReceipts([3, 3, 3], 3, 3)", () => mod.splitReceipts([3, 3, 3], 3, 3), [3, 0]);
}
