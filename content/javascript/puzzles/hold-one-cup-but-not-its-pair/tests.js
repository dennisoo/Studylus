function run(mod, testCase) {
  testCase("cupSwap([0, 1, 1], [[0, 1], [1, 0], [2, 2]], 0, 2)", () => mod.cupSwap([0, 1, 1], [[0, 1], [1, 0], [2, 2]], 0, 2), -1);
  testCase("cupSwap([0, 1], [[1, 0], [0, 2]], 0, 1)", () => mod.cupSwap([0, 1], [[1, 0], [0, 2]], 0, 1), 0);
  testCase("cupSwap([], [], 0, 0)", () => mod.cupSwap([], [], 0, 0), -1);
  testCase("cupSwap([0, 1], [[0, 0], [1, 1]], 1, 1)", () => mod.cupSwap([0, 1], [[0, 0], [1, 1]], 1, 1), 0);
  testCase("cupSwap([1], [[0, 0], [0, 1]], 1, 0)", () => mod.cupSwap([1], [[0, 0], [0, 1]], 1, 0), 1);
  testCase("cupSwap([0, 0, 0], [[1, 1]], 1, 0)", () => mod.cupSwap([0, 0, 0], [[1, 1]], 1, 0), 0);
  testCase("cupSwap([2, 2, 0], [[1, 0], [0, 0]], 2, 1)", () => mod.cupSwap([2, 2, 0], [[1, 0], [0, 0]], 2, 1), 1);
}
