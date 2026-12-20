function run(mod, testCase) {
  testCase("stillOwed([1, 2, -1, -2, -1])", () => mod.stillOwed([1, 2, -1, -2, -1]), 1);
  testCase("stillOwed([2, -2, 2, -2])", () => mod.stillOwed([2, -2, 2, -2]), 1);
  testCase("stillOwed([])", () => mod.stillOwed([]), 0);
  testCase("stillOwed([-1, -1, 1])", () => mod.stillOwed([-1, -1, 1]), 1);
  testCase("stillOwed([1, -1, -1, -1])", () => mod.stillOwed([1, -1, -1, -1]), 0);
  testCase("stillOwed([1, 2, -1, -2, -1, 3, -2])", () => mod.stillOwed([1, 2, -1, -2, -1, 3, -2]), 1);
  testCase("stillOwed([3, -3, -3, 3])", () => mod.stillOwed([3, -3, -3, 3]), 1);
}
