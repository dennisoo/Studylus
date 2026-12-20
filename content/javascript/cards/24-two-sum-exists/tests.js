function run(mod, testCase) {
  testCase("twoSumExists([2, 7, 11], 9)", () => mod.twoSumExists([2, 7, 11], 9), true);
  testCase("twoSumExists([3, 1], 6)", () => mod.twoSumExists([3, 1], 6), false);
  testCase("twoSumExists([3, 3], 6)", () => mod.twoSumExists([3, 3], 6), true);
  testCase("twoSumExists([], 0)", () => mod.twoSumExists([], 0), false);
}
