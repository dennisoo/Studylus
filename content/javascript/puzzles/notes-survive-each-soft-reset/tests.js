function run(mod, testCase) {
  testCase("notes([true, true], [0, 0, -1])", () => mod.notes([true, true], [0, 0, -1]), [false, true]);
  testCase("notes([true], [-1])", () => mod.notes([true], [-1]), [true]);
  testCase("notes([true, true], [-2, 1, -1])", () => mod.notes([true, true], [-2, 1, -1]), [false, false]);
  testCase("notes([false, true], [0, -1, 0])", () => mod.notes([false, true], [0, -1, 0]), [true, true]);
  testCase("notes([true], [0, 0, -1, -1])", () => mod.notes([true], [0, 0, -1, -1]), [false]);
  testCase("notes([], [-1, -2])", () => mod.notes([], [-1, -2]), []);
}
