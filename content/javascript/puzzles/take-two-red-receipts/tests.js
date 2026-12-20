function run(mod, testCase) {
  testCase("redReceipts([-1, 2, 0, -3, 0, -5])", () => mod.redReceipts([-1, 2, 0, -3, 0, -5]), [-1, -3]);
  testCase("redReceipts([0, 0, -2])", () => mod.redReceipts([0, 0, -2]), []);
  testCase("redReceipts([])", () => mod.redReceipts([]), []);
  testCase("redReceipts([-1, 0, -2])", () => mod.redReceipts([-1, 0, -2]), [-1, -2]);
  testCase("redReceipts([5, -2, 7])", () => mod.redReceipts([5, -2, 7]), [-2]);
  testCase("redReceipts([0, -5, 0, -8])", () => mod.redReceipts([0, -5, 0, -8]), [-5]);
  testCase("redReceipts([-1, 0, 0, -2])", () => mod.redReceipts([-1, 0, 0, -2]), [-1]);
}
