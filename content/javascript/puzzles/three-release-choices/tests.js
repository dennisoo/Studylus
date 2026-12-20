function run(mod, testCase) {
  testCase("releaseTime([[0, 3, 0], [0, 2, 0], [0, 4, 1]])", () => mod.releaseTime([[0, 3, 0], [0, 2, 0], [0, 4, 1]]), 4);
  testCase("releaseTime([[0, 5, 0], [0, 5, 1], [0, 5, 0], [0, 5, 1]])", () => mod.releaseTime([[0, 5, 0], [0, 5, 1], [0, 5, 0], [0, 5, 1]]), 10);
  testCase("releaseTime([])", () => mod.releaseTime([]), 0);
  testCase("releaseTime([[0, 5, 0], [0, 6, 0], [0, 9, 0]])", () => mod.releaseTime([[0, 5, 0], [0, 6, 0], [0, 9, 0]]), 9);
  testCase("releaseTime([[20, 1, 0], [0, 30, 1]])", () => mod.releaseTime([[20, 1, 0], [0, 30, 1]]), 50);
  testCase("releaseTime([[0, 8, 0], [0, 8, 1], [0, 8, 1]])", () => mod.releaseTime([[0, 8, 0], [0, 8, 1], [0, 8, 1]]), 8);
}
