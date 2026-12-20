function run(mod, testCase) {
  testCase("counterCrossing(9, [3, 4], [2, 3], 8)", () => mod.counterCrossing(9, [3, 4], [2, 3], 8), 3);
  testCase("counterCrossing(9, [2, 3], [1, 2], 2)", () => mod.counterCrossing(9, [2, 3], [1, 2], 2), 2);
  testCase("counterCrossing(0, [1, 1], [1, 1], 1)", () => mod.counterCrossing(0, [1, 1], [1, 1], 1), -1);
  testCase("counterCrossing(9, [2, 3], [1, 2], 10)", () => mod.counterCrossing(9, [2, 3], [1, 2], 10), -1);
  testCase("counterCrossing(9, [3, 5], [2, 6], 1)", () => mod.counterCrossing(9, [3, 5], [2, 6], 1), 3);
  testCase("counterCrossing(3, [4, 10], [2, 0], 4)", () => mod.counterCrossing(3, [4, 10], [2, 0], 4), -1);
  testCase("counterCrossing(10, [1, 1], [1, 1], 3)", () => mod.counterCrossing(10, [1, 1], [1, 1], 3), -1);
}
