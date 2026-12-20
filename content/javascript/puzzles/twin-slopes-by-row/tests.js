function run(mod, testCase) {
  testCase("slopeSeams([[0, 9, 0, 0], [0, 1, 4, 0], [0, 0, 0, 3]])", () => mod.slopeSeams([[0, 9, 0, 0], [0, 1, 4, 0], [0, 0, 0, 3]]), [-1, 2, -1]);
  testCase("slopeSeams([[0, 0, 0, 0]])", () => mod.slopeSeams([[0, 0, 0, 0]]), [-1]);
  testCase("slopeSeams([])", () => mod.slopeSeams([]), []);
  testCase("slopeSeams([[0, 0, 0], [1, 4, 0], [2, 4, 0]])", () => mod.slopeSeams([[0, 0, 0], [1, 4, 0], [2, 4, 0]]), [-1, -1, -1]);
  testCase("slopeSeams([[1, 0, 0, 0], [0, 0, 4, 0], [0, 0, 0, 5]])", () => mod.slopeSeams([[1, 0, 0, 0], [0, 0, 4, 0], [0, 0, 0, 5]]), [-1, 2, -1]);
  testCase("slopeSeams([[0, 0, 0, 0, 0], [0, 0, 1, 4, 0], [0, 0, 0, 0, 3]])", () => mod.slopeSeams([[0, 0, 0, 0, 0], [0, 0, 1, 4, 0], [0, 0, 0, 0, 3]]), [-1, 3, -1]);
  testCase("slopeSeams([[0, 0, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0]])", () => mod.slopeSeams([[0, 0, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0]]), [-1, -1, -1]);
}
