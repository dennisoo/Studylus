function run(mod, testCase) {
  testCase("allowRequests([1, 2, 3, 4, 11], 2, 10)", () => mod.allowRequests([1, 2, 3, 4, 11], 2, 10), [true, true, false, false, true]);
  testCase("allowRequests([], 2, 5)", () => mod.allowRequests([], 2, 5), []);
  testCase("allowRequests([1, 1, 2], 1, 2)", () => mod.allowRequests([1, 1, 2], 1, 2), [true, false, false]);
  testCase("allowRequests([1, 3], 1, 2)", () => mod.allowRequests([1, 3], 1, 2), [true, true]);
}
