function run(mod, testCase) {
  testCase("uniqueSorted([10, 2, 10, 1, 2])", () => mod.uniqueSorted([10, 2, 10, 1, 2]), [1, 2, 10]);
  testCase("uniqueSorted([])", () => mod.uniqueSorted([]), []);
  testCase("uniqueSorted([-5, 100, -5, 20])", () => mod.uniqueSorted([-5, 100, -5, 20]), [-5, 20, 100]);
}
