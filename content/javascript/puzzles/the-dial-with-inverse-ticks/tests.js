function run(mod, testCase) {
  testCase("bestDialStart(5, [1, 2, 1], [1, 2], 2)", () => mod.bestDialStart(5, [1, 2, 1], [1, 2], 2), 0);
  testCase("bestDialStart(4, [], [2], 0)", () => mod.bestDialStart(4, [], [2], 0), 0);
  testCase("bestDialStart(1, [1, 0, 2], [0, 0], 1)", () => mod.bestDialStart(1, [1, 0, 2], [0, 0], 1), 0);
  testCase("bestDialStart(5, [2], [0], 0)", () => mod.bestDialStart(5, [2], [0], 0), 2);
  testCase("bestDialStart(6, [0, 0, 0], [2, 2, 4], 1)", () => mod.bestDialStart(6, [0, 0, 0], [2, 2, 4], 1), 2);
  testCase("bestDialStart(6, [1, 1], [0, 2], 2)", () => mod.bestDialStart(6, [1, 1], [0, 2], 2), 0);
  testCase("bestDialStart(4, [2, 2], [], 1)", () => mod.bestDialStart(4, [2, 2], [], 1), 0);
}
