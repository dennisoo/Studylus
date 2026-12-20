function run(mod, testCase) {
  testCase("sameDisplay(0, 7, [0, 2], [1, 2])", () => mod.sameDisplay(0, 7, [0, 2], [1, 2]), 4);
  testCase("sameDisplay(0, 4, [0, 2], [0, 3])", () => mod.sameDisplay(0, 4, [0, 2], [0, 3]), 3);
  testCase("sameDisplay(-1, -1, [0, 2], [1, 2])", () => mod.sameDisplay(-1, -1, [0, 2], [1, 2]), 0);
  testCase("sameDisplay(-3, 1, [0, 2], [0, 2])", () => mod.sameDisplay(-3, 1, [0, 2], [0, 2]), 5);
  testCase("sameDisplay(-5, 5, [1, 3], [-1, 3])", () => mod.sameDisplay(-5, 5, [1, 3], [-1, 3]), 4);
  testCase("sameDisplay(100, 105, [0, 2], [0, 3])", () => mod.sameDisplay(100, 105, [0, 2], [0, 3]), 0);
  testCase("sameDisplay(0, 0, [0, 2], [0, 2])", () => mod.sameDisplay(0, 0, [0, 2], [0, 2]), 1);
}
