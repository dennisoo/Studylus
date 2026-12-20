function run(mod, testCase) {
  testCase("markFare(10, 8, 2)", () => mod.markFare(10, 8, 2), [3, true]);
  testCase("markFare(8, 1, 5)", () => mod.markFare(8, 1, 5), [4, true]);
  testCase("markFare(1, 0, 0)", () => mod.markFare(1, 0, 0), [0, true]);
  testCase("markFare(8, 7, 0)", () => mod.markFare(8, 7, 0), [0, true]);
  testCase("markFare(8, 1, 0)", () => mod.markFare(8, 1, 0), [1, false]);
  testCase("markFare(8, 0, 7)", () => mod.markFare(8, 0, 7), [1, false]);
  testCase("markFare(9, 7, 3)", () => mod.markFare(9, 7, 3), [4, true]);
  testCase("markFare(9, 3, 7)", () => mod.markFare(9, 3, 7), [4, true]);
}
