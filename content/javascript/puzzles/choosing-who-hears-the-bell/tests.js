function run(mod, testCase) {
  testCase("bellStations(3, [[1, 1], [2, 0], [2, 0], [0, 1], [2, 0]])", () => mod.bellStations(3, [[1, 1], [2, 0], [2, 0], [0, 1], [2, 0]]), [0, 2, 0]);
  testCase("bellStations(2, [[1, 0], [1, 1], [2, 0], [0, 0], [2, 0]])", () => mod.bellStations(2, [[1, 0], [1, 1], [2, 0], [0, 0], [2, 0]]), [-1, 0]);
  testCase("bellStations(1, [])", () => mod.bellStations(1, []), []);
  testCase("bellStations(1, [[2, 0], [1, 0], [2, 0], [0, 0], [2, 0]])", () => mod.bellStations(1, [[2, 0], [1, 0], [2, 0], [0, 0], [2, 0]]), [0, -1, 0]);
  testCase("bellStations(4, [[2, 0], [1, 1], [2, 0], [2, 0], [2, 0]])", () => mod.bellStations(4, [[2, 0], [1, 1], [2, 0], [2, 0], [2, 0]]), [0, 2, 3, 0]);
  testCase("bellStations(3, [[1, 1], [2, 0], [1, 0], [1, 2], [2, 0], [0, 2], [2, 0]])", () => mod.bellStations(3, [[1, 1], [2, 0], [1, 0], [1, 2], [2, 0], [0, 2], [2, 0]]), [0, -1, 2]);
}
