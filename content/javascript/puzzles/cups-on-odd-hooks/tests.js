function run(mod, testCase) {
  testCase("oddHooks([-2, 4, 3, -5, -1, -6])", () => mod.oddHooks([-2, 4, 3, -5, -1, -6]), [-2, -4, 3, -5, -1, 6]);
  testCase("oddHooks([0, 3, -1])", () => mod.oddHooks([0, 3, -1]), [0, 3, -1]);
  testCase("oddHooks([])", () => mod.oddHooks([]), []);
  testCase("oddHooks([-3])", () => mod.oddHooks([-3]), [-3]);
  testCase("oddHooks([-4, 0, 2, 1])", () => mod.oddHooks([-4, 0, 2, 1]), [-4, 0, 2, 1]);
  testCase("oddHooks([5, -1, -2, -3])", () => mod.oddHooks([5, -1, -2, -3]), [5, -1, -2, 3]);
  testCase("oddHooks([-1, 1, 1, 1, -1, 1])", () => mod.oddHooks([-1, 1, 1, 1, -1, 1]), [-1, -1, 1, 1, -1, -1]);
}
