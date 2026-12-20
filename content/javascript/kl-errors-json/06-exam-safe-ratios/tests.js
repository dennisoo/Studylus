function run(mod, testCase) {
  testCase("safeRatios([[10, 4], [5, 0], [1, 3]])", () => mod.safeRatios([[10, 4], [5, 0], [1, 3]]), [2.5, 0.33]);
  testCase("safeRatios([])", () => mod.safeRatios([]), []);
  testCase("safeRatios([[NaN, 2], [6, 2]])", () => mod.safeRatios([[NaN, 2], [6, 2]]), [3]);
}
