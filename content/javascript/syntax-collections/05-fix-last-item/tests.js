function run(mod, testCase) {
  testCase("lastOrNull([10, 20, 30])", () => mod.lastOrNull([10, 20, 30]), 30);
  testCase("lastOrNull([])", () => mod.lastOrNull([]), null);
  testCase("lastOrNull([0])", () => mod.lastOrNull([0]), 0);
}
