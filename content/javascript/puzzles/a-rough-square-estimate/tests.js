function run(mod, testCase) {
  testCase("tileEstimateCount(1, 10, 1, 1, 1)", () => mod.tileEstimateCount(1, 10, 1, 1, 1), 7);
  testCase("tileEstimateCount(0, 12, 3, 2, 2)", () => mod.tileEstimateCount(0, 12, 3, 2, 2), 5);
  testCase("tileEstimateCount(0, 0, 1, 1, 1)", () => mod.tileEstimateCount(0, 0, 1, 1, 1), 0);
  testCase("tileEstimateCount(1, 4, 1, 1, 2)", () => mod.tileEstimateCount(1, 4, 1, 1, 2), 0);
  testCase("tileEstimateCount(1, 10, 1, 1, 2)", () => mod.tileEstimateCount(1, 10, 1, 1, 2), 2);
  testCase("tileEstimateCount(2, 2, 2, 1, 1)", () => mod.tileEstimateCount(2, 2, 2, 1, 1), 0);
  testCase("tileEstimateCount(5, 5, 3, 2, 2)", () => mod.tileEstimateCount(5, 5, 3, 2, 2), 1);
}
