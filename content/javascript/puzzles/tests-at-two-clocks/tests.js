function run(mod, testCase) {
  testCase("activeAtChecks([[0, 3, 3], [2, 3, 3], [3, 4, 5]], [[0, 3], [3, 3], [5, 3]])", () => mod.activeAtChecks([[0, 3, 3], [2, 3, 3], [3, 4, 5]], [[0, 3], [3, 3], [5, 3]]), [[true, 1], [true, 2], [false, 1]]);
  testCase("activeAtChecks([[1, 4, 5], [2, 4, 0]], [[1, 4], [2, 4]])", () => mod.activeAtChecks([[1, 4, 5], [2, 4, 0]], [[1, 4], [2, 4]]), [[true, 1], [false, 0]]);
  testCase("activeAtChecks([], [])", () => mod.activeAtChecks([], []), []);
  testCase("activeAtChecks([], [[0, 4]])", () => mod.activeAtChecks([], [[0, 4]]), [[false, 0]]);
  testCase("activeAtChecks([[0, 0, 5], [0, 1, 4], [0, 0, 1]], [[0, 0], [1, 0], [4, 1]])", () => mod.activeAtChecks([[0, 0, 5], [0, 1, 4], [0, 0, 1]], [[0, 0], [1, 0], [4, 1]]), [[true, 2], [false, 1], [false, 0]]);
  testCase("activeAtChecks([[1, 4, 2], [3, 4, 3]], [[3, 4], [6, 4]])", () => mod.activeAtChecks([[1, 4, 2], [3, 4, 3]], [[3, 4], [6, 4]]), [[true, 1], [false, 0]]);
}
