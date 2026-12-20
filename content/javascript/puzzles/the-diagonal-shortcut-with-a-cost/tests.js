function run(mod, testCase) {
  testCase("gateRoute([[1, 9], [9, 2]], [[1, 1]], 3)", () => mod.gateRoute([[1, 9], [9, 2]], [[1, 1]], 3), 5);
  testCase("gateRoute([[0, -1], [-1, 4]], [], 0)", () => mod.gateRoute([[0, -1], [-1, 4]], [], 0), -1);
  testCase("gateRoute([[5]], [], 0)", () => mod.gateRoute([[5]], [], 0), 0);
  testCase("gateRoute([[-1, 0], [0, 0]], [[1, 1]], 0)", () => mod.gateRoute([[-1, 0], [0, 0]], [[1, 1]], 0), -1);
  testCase("gateRoute([[0, 0], [0, 0]], [[1, 1]], 10)", () => mod.gateRoute([[0, 0], [0, 0]], [[1, 1]], 10), 0);
  testCase("gateRoute([[0, 8, 8], [8, 1, 8], [8, 8, 1]], [[1, 1], [2, 2]], 1)", () => mod.gateRoute([[0, 8, 8], [8, 1, 8], [8, 8, 1]], [[1, 1], [2, 2]], 1), 11);
  testCase("gateRoute([[0, -1], [-1, 4]], [[1, 1]], 2)", () => mod.gateRoute([[0, -1], [-1, 4]], [[1, 1]], 2), 6);
}
