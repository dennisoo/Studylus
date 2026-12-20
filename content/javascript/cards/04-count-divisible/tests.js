function run(mod, testCase) {
  testCase("countDivisible([3, 4, 6, 7], 3)", () => mod.countDivisible([3, 4, 6, 7], 3), 2);
  testCase("countDivisible([], 2)", () => mod.countDivisible([], 2), 0);
  testCase("countDivisible([0, 5], 5)", () => mod.countDivisible([0, 5], 5), 2);
}
