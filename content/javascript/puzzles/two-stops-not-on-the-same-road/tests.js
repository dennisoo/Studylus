function run(mod, testCase) {
  testCase("distinctStops([[1, 4, 2], [1, 8, 3], [2, 4, 3], [2, 8, 3]])", () => mod.distinctStops([[1, 4, 2], [1, 8, 3], [2, 4, 3], [2, 8, 3]]), [0, 3]);
  testCase("distinctStops([[9, 4, 2], [7, 5, 2]])", () => mod.distinctStops([[9, 4, 2], [7, 5, 2]]), []);
  testCase("distinctStops([])", () => mod.distinctStops([]), []);
  testCase("distinctStops([[7, 0, 2], [8, 1, 0], [9, 1, 1]])", () => mod.distinctStops([[7, 0, 2], [8, 1, 0], [9, 1, 1]]), [0, 1]);
  testCase("distinctStops([[0, 8, 2], [1, 2, 3], [2, 3, 0]])", () => mod.distinctStops([[0, 8, 2], [1, 2, 3], [2, 3, 0]]), [1, 2]);
}
