function run(mod, testCase) {
  testCase("splitPaired(29, 2, 3, 6)", () => mod.splitPaired(29, 2, 3, 6), [8, 9]);
  testCase("splitPaired(7, 1, 2, 5)", () => mod.splitPaired(7, 1, 2, 5), [0, 7]);
  testCase("splitPaired(0, 2, 4, 3)", () => mod.splitPaired(0, 2, 4, 3), [0, 0]);
  testCase("splitPaired(20, 1, 3, 3)", () => mod.splitPaired(20, 1, 3, 3), [5, 0]);
  testCase("splitPaired(29, 1, 6, 9)", () => mod.splitPaired(29, 1, 6, 9), [3, 8]);
  testCase("splitPaired(33, 2, 4, 6)", () => mod.splitPaired(33, 2, 4, 6), [6, 15]);
}
