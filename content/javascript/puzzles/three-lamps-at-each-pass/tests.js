function run(mod, testCase) {
  testCase("lampPasses(4, [1, 0, 3])", () => mod.lampPasses(4, [1, 0, 3]), [true, true, false, true]);
  testCase("lampPasses(3, [0, 0])", () => mod.lampPasses(3, [0, 0]), [true, true, false]);
  testCase("lampPasses(0, [])", () => mod.lampPasses(0, []), []);
  testCase("lampPasses(3, [1, 1, 1])", () => mod.lampPasses(3, [1, 1, 1]), [false, false, false]);
  testCase("lampPasses(5, [0, 4])", () => mod.lampPasses(5, [0, 4]), [true, true, false, true, true]);
  testCase("lampPasses(2, [0, 1])", () => mod.lampPasses(2, [0, 1]), [true, true]);
  testCase("lampPasses(4, [])", () => mod.lampPasses(4, []), [false, false, false, false]);
}
