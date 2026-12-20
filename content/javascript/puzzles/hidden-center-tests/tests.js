function run(mod, testCase) {
  testCase("centerWindows([[0, 0, 0], [0, 0, 0], [0, 0, 0]], [3, 5, 3])", () => mod.centerWindows([[0, 0, 0], [0, 0, 0], [0, 0, 0]], [3, 5, 3]), [1, 0, 1]);
  testCase("centerWindows([[1, 0, 1], [0, 1, 0], [0, 0, 0]], [3])", () => mod.centerWindows([[1, 0, 1], [0, 1, 0], [0, 0, 0]], [3]), [1]);
  testCase("centerWindows([], [3])", () => mod.centerWindows([], [3]), [0]);
  testCase("centerWindows([[1, 0, 0], [0, 1, 0], [0, 0, 0]], [3])", () => mod.centerWindows([[1, 0, 0], [0, 1, 0], [0, 0, 0]], [3]), [0]);
  testCase("centerWindows([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], [3, 4, 120])", () => mod.centerWindows([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], [3, 4, 120]), [2, 0, 0]);
  testCase("centerWindows([[0, 0, 0], [0, -1, 0], [-1, -1, 0]], [3, 3])", () => mod.centerWindows([[0, 0, 0], [0, -1, 0], [-1, -1, 0]], [3, 3]), [1, 1]);
  testCase("centerWindows([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], [4, 3])", () => mod.centerWindows([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], [4, 3]), [1, 4]);
}
