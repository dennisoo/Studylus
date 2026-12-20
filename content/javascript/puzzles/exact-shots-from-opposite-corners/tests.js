function run(mod, testCase) {
  testCase("cornerSpots([[1, 1], [1, 1]])", () => mod.cornerSpots([[1, 1], [1, 1]]), [0, 1]);
  testCase("cornerSpots([[1, 2], [3, 4]])", () => mod.cornerSpots([[1, 2], [3, 4]]), []);
  testCase("cornerSpots([[3, 0, 1], [1, 0, 3]])", () => mod.cornerSpots([[3, 0, 1], [1, 0, 3]]), [0, 2]);
  testCase("cornerSpots([[0, 0, 0], [0, 0, 0]])", () => mod.cornerSpots([[0, 0, 0], [0, 0, 0]]), [0, 2]);
  testCase("cornerSpots([[2, 1, 1], [1, -1, 2], [0, 0, 1]])", () => mod.cornerSpots([[2, 1, 1], [1, -1, 2], [0, 0, 1]]), []);
  testCase("cornerSpots([[0, -2], [0, 2]])", () => mod.cornerSpots([[0, -2], [0, 2]]), [0, 1]);
  testCase("cornerSpots([[4, 0], [4, 0]])", () => mod.cornerSpots([[4, 0], [4, 0]]), []);
}
