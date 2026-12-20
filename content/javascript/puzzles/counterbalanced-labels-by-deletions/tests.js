function run(mod, testCase) {
  testCase("balancedTrim([1, 1, 1])", () => mod.balancedTrim([1, 1, 1]), 3);
  testCase("balancedTrim([1, 0, 0, 1, 0])", () => mod.balancedTrim([1, 0, 0, 1, 0]), 5);
  testCase("balancedTrim([])", () => mod.balancedTrim([]), 0);
  testCase("balancedTrim([0, 1, 0])", () => mod.balancedTrim([0, 1, 0]), 0);
  testCase("balancedTrim([0, 0, 1])", () => mod.balancedTrim([0, 0, 1]), 0);
  testCase("balancedTrim([0, 1, 1])", () => mod.balancedTrim([0, 1, 1]), 0);
  testCase("balancedTrim([1, 1, 0, 1, 0])", () => mod.balancedTrim([1, 1, 0, 1, 0]), 5);
  testCase("balancedTrim([0, 0, 0, 1, 0, 1, 1])", () => mod.balancedTrim([0, 0, 0, 1, 0, 1, 1]), 5);
  testCase("balancedTrim([1, 1, 0, 0])", () => mod.balancedTrim([1, 1, 0, 0]), 0);
}
