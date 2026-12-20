function run(mod, testCase) {
  testCase("sumRangeStep(0, 10, 3)", () => mod.sumRangeStep(0, 10, 3), 18);
  testCase("sumRangeStep(5, 5, 2)", () => mod.sumRangeStep(5, 5, 2), 0);
  testCase("sumRangeStep(1, 6, 2)", () => mod.sumRangeStep(1, 6, 2), 9);
  testCase("sumRangeStep(0, 6, 3)", () => mod.sumRangeStep(0, 6, 3), 3);
}
