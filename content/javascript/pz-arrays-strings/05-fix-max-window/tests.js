function run(mod, testCase) {
  testCase("maxWindowSum([2, 1, 5, 1, 3, 2], 3)", () => mod.maxWindowSum([2, 1, 5, 1, 3, 2], 3), 9);
  testCase("maxWindowSum([1, 2], 3)", () => mod.maxWindowSum([1, 2], 3), null);
  testCase("maxWindowSum([-5, -2, -8, -1], 2)", () => mod.maxWindowSum([-5, -2, -8, -1], 2), -7);
}
