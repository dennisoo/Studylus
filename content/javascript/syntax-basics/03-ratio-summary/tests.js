function run(mod, testCase) {
  testCase("ratioSummary(7, 2)", () => mod.ratioSummary(7, 2), "3 (rem 1)");
  testCase("ratioSummary(-7, 2)", () => mod.ratioSummary(-7, 2), "-3 (rem -1)");
  testCase("ratioSummary(5, 0)", () => mod.ratioSummary(5, 0), "undefined");
  testCase("ratioSummary(9, 3)", () => mod.ratioSummary(9, 3), "3 (rem 0)");
}
