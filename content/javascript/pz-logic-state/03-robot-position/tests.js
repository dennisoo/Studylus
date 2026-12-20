function run(mod, testCase) {
  testCase("finalPosition(['U', 'R', 'R', 'D'])", () => mod.finalPosition(["U", "R", "R", "D"]), [2, 0]);
  testCase("finalPosition([])", () => mod.finalPosition([]), [0, 0]);
  testCase("finalPosition(['L', 'D', 'X'])", () => mod.finalPosition(["L", "D", "X"]), [-1, -1]);
}
