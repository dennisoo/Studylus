function run(mod, testCase) {
  testCase("minMax([4, 1, 9, 2])", () => mod.minMax([4, 1, 9, 2]), [1, 9]);
  testCase("minMax([])", () => mod.minMax([]), null);
  testCase("minMax([-5, -1])", () => mod.minMax([-5, -1]), [-5, -1]);
}
