function run(mod, testCase) {
  testCase("quillRequests([1, 2, 1, 2, 2], 2)", () => mod.quillRequests([1, 2, 1, 2, 2], 2), [true, false, true, false, true]);
  testCase("quillRequests([1, 2, 1], 0)", () => mod.quillRequests([1, 2, 1], 0), [true, true, true]);
  testCase("quillRequests([], 3)", () => mod.quillRequests([], 3), []);
  testCase("quillRequests([1, 2], 1)", () => mod.quillRequests([1, 2], 1), [true, true]);
  testCase("quillRequests([5, 5, 4, 5, 4], 2)", () => mod.quillRequests([5, 5, 4, 5, 4], 2), [true, true, false, true, false]);
  testCase("quillRequests([0, 0, 1, 1], 3)", () => mod.quillRequests([0, 0, 1, 1], 3), [true, true, false, false]);
}
