function run(mod, testCase) {
  testCase("sitOut([5, 1, 5, 0, -2, 3, 0, 0])", () => mod.sitOut([5, 1, 5, 0, -2, 3, 0, 0]), [5, 1, 0, -2, 0, 0]);
  testCase("sitOut([0, -2, 0])", () => mod.sitOut([0, -2, 0]), [0, -2, 0]);
  testCase("sitOut([])", () => mod.sitOut([]), []);
  testCase("sitOut([4])", () => mod.sitOut([4]), []);
  testCase("sitOut([-1, -5])", () => mod.sitOut([-1, -5]), [-1, -5]);
  testCase("sitOut([5, 0, 2, 2, 9, 0, 3, 1, 3])", () => mod.sitOut([5, 0, 2, 2, 9, 0, 3, 1, 3]), [0, 2, 2, 0, 3, 1]);
  testCase("sitOut([1, 2, 1, 2])", () => mod.sitOut([1, 2, 1, 2]), [1, 2, 1]);
}
