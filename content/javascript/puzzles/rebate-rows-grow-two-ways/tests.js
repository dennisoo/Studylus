function run(mod, testCase) {
  testCase("rebateRows(0, 7, [[0, 2, -1, 2, 6], [1, 2, 8, -1, 6]])", () => mod.rebateRows(0, 7, [[0, 2, -1, 2, 6], [1, 2, 8, -1, 6]]), 30);
  testCase("rebateRows(5, 7, [[0, 3, 6, 0, 2]])", () => mod.rebateRows(5, 7, [[0, 3, 6, 0, 2]]), 2);
  testCase("rebateRows(4, 4, [])", () => mod.rebateRows(4, 4, []), 0);
  testCase("rebateRows(0, 5, [[0, 1, -1, 1, 2]])", () => mod.rebateRows(0, 5, [[0, 1, -1, 1, 2]]), 7);
  testCase("rebateRows(0, 5, [[0, 1, 5, -1, 2]])", () => mod.rebateRows(0, 5, [[0, 1, 5, -1, 2]]), 9);
  testCase("rebateRows(1, 9, [[10, 1, 100, 1, 10]])", () => mod.rebateRows(1, 9, [[10, 1, 100, 1, 10]]), 0);
  testCase("rebateRows(0, 4, [[0, 2, 0, 9, 0], [1, 2, 4, 2, 10]])", () => mod.rebateRows(0, 4, [[0, 2, 0, 9, 0], [1, 2, 4, 2, 10]]), 16);
}
