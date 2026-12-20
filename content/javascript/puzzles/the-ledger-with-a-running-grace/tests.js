function run(mod, testCase) {
  testCase("grace([1, 3], [1, 1], 3)", () => mod.grace([1, 3], [1, 1], 3), [1, 0]);
  testCase("grace([0, 0], [2, 1], 3)", () => mod.grace([0, 0], [2, 1], 3), [0, 0]);
  testCase("grace([0, 0], [1, 1], 3)", () => mod.grace([0, 0], [1, 1], 3), [0, 3]);
  testCase("grace([3, 4, 1], [2, 1000000000], 0)", () => mod.grace([3, 4, 1], [2, 1000000000], 0), [2666666672, 0]);
  testCase("grace([1], [0, 1], 2)", () => mod.grace([1], [0, 1], 2), [0, 0]);
  testCase("grace([3], [], 9)", () => mod.grace([3], [], 9), [0, 9]);
  testCase("grace([1, 0], [2, 1], 4)", () => mod.grace([1, 0], [2, 1], 4), [1, 0]);
}
