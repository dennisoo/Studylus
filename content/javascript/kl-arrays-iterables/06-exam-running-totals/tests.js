function run(mod, testCase) {
  testCase("runningTotals([2, 3, -1, 4])", () => mod.runningTotals([2, 3, -1, 4]), [2, 5, 4, 8]);
  testCase("runningTotals([])", () => mod.runningTotals([]), []);
  testCase("runningTotals([5])", () => mod.runningTotals([5]), [5]);
}
