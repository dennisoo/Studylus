function run(mod, testCase) {
  testCase("notchPositions(3, 2, 5, [-3, 0, 4])", () => mod.notchPositions(3, 2, 5, [-3, 0, 4]), [[2, 4], [3, 2], [4, 1]]);
  testCase("notchPositions(0, 0, 3, [-3, -1])", () => mod.notchPositions(0, 0, 3, [-3, -1]), [[-1, 0], [-1, 2]]);
  testCase("notchPositions(-3, 1, 4, [])", () => mod.notchPositions(-3, 1, 4, []), []);
  testCase("notchPositions(0, 0, 1, [-5, 0, 9])", () => mod.notchPositions(0, 0, 1, [-5, 0, 9]), [[-5, 0], [0, 0], [9, 0]]);
  testCase("notchPositions(-2, 4, 5, [-11, -9, 1, 7])", () => mod.notchPositions(-2, 4, 5, [-11, -9, 1, 7]), [[-4, 3], [-3, 0], [-1, 0], [0, 1]]);
}
