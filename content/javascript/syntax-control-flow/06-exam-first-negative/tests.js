function run(mod, testCase) {
  testCase("firstNegative([3, -2, -5])", () => mod.firstNegative([3, -2, -5]), -2);
  testCase("firstNegative([0, 4])", () => mod.firstNegative([0, 4]), null);
  testCase("firstNegative([])", () => mod.firstNegative([]), null);
}
