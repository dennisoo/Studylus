function run(mod, testCase) {
  testCase("floor([0, 1, 1], 0)", () => mod.floor([0, 1, 1], 0), [1, 2]);
  testCase("floor([1, 2, 0], 0)", () => mod.floor([1, 2, 0], 0), [2, 1]);
  testCase("floor([], 4)", () => mod.floor([], 4), [4, 0]);
  testCase("floor([1, 0], 1)", () => mod.floor([1, 0], 1), [0, 1]);
  testCase("floor([0, 0], 0)", () => mod.floor([0, 0], 0), [0, 2]);
  testCase("floor([2, 1, 0], 0)", () => mod.floor([2, 1, 0], 0), [0, 3]);
}
