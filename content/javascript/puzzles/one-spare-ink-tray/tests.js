function run(mod, testCase) {
  testCase("ink(2, 4, [3, 1, -2, 4])", () => mod.ink(2, 4, [3, 1, -2, 4]), [0, 1]);
  testCase("ink(1, 2, [4, 3])", () => mod.ink(1, 2, [4, 3]), [0, 1]);
  testCase("ink(2, 2, [])", () => mod.ink(2, 2, []), [2, 0]);
  testCase("ink(0, 2, [1, 0, 1])", () => mod.ink(0, 2, [1, 0, 1]), [0, 1]);
  testCase("ink(0, 2, [3, -1, 3])", () => mod.ink(0, 2, [3, -1, 3]), [0, 1]);
  testCase("ink(2, 0, [1, 2])", () => mod.ink(2, 0, [1, 2]), [1, 1]);
  testCase("ink(0, 0, [0])", () => mod.ink(0, 0, [0]), [0, 0]);
}
