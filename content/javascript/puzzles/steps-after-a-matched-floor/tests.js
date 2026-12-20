function run(mod, testCase) {
  testCase("nextMatching([0, 1, 2], [1, 2], [1, 3], 8)", () => mod.nextMatching([0, 1, 2], [1, 2], [1, 3], 8), [3, 3, 4]);
  testCase("nextMatching([4, 5], [2, 3], [2, 3], 5)", () => mod.nextMatching([4, 5], [2, 3], [2, 3], 5), [5, -1]);
  testCase("nextMatching([], [1, 2], [1, 3], 7)", () => mod.nextMatching([], [1, 2], [1, 3], 7), []);
  testCase("nextMatching([9], [1, 2], [1, 3], 8)", () => mod.nextMatching([9], [1, 2], [1, 3], 8), [-1]);
  testCase("nextMatching([0, 2, 4], [1, 3], [2, 5], 7)", () => mod.nextMatching([0, 2, 4], [1, 3], [2, 5], 7), [3, 3, 6]);
  testCase("nextMatching([0, 1], [3, 1], [1, 1], 10)", () => mod.nextMatching([0, 1], [3, 1], [1, 1], 10), [-1, -1]);
}
