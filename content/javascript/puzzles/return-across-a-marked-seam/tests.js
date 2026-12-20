function run(mod, testCase) {
  testCase("seamReturn(2, 3, 4, [3, 4, 5], [6])", () => mod.seamReturn(2, 3, 4, [3, 4, 5], [6]), 5);
  testCase("seamReturn(1, 2, 4, [5, 6], [5])", () => mod.seamReturn(1, 2, 4, [5, 6], [5]), 6);
  testCase("seamReturn(0, 1, 2, [], [])", () => mod.seamReturn(0, 1, 2, [], []), null);
  testCase("seamReturn(2, 3, 2, [0, 1], [])", () => mod.seamReturn(2, 3, 2, [0, 1], []), 0);
  testCase("seamReturn(0, 1, 1, [2, 3], [1])", () => mod.seamReturn(0, 1, 1, [2, 3], [1]), null);
  testCase("seamReturn(-1, 1, 0, [0, 2, -2], [])", () => mod.seamReturn(-1, 1, 0, [0, 2, -2], []), null);
}
