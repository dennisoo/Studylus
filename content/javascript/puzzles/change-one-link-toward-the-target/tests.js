function run(mod, testCase) {
  testCase("targetLinks([1, 2, -1], 0, 2, 1)", () => mod.targetLinks([1, 2, -1], 0, 2, 1), [[0, 2]]);
  testCase("targetLinks([1, -1, 3, -1], 0, 3, 2)", () => mod.targetLinks([1, -1, 3, -1], 0, 3, 2), [[0, 2], [1, 3]]);
  testCase("targetLinks([-1], 0, 0, 0)", () => mod.targetLinks([-1], 0, 0, 0), []);
  testCase("targetLinks([1, 0, -1], 0, 2, 2)", () => mod.targetLinks([1, 0, -1], 0, 2, 2), [[1, 2]]);
  testCase("targetLinks([1, 2, -1], 0, 2, 2)", () => mod.targetLinks([1, 2, -1], 0, 2, 2), []);
  testCase("targetLinks([0, -1, 1, 2], 0, 1, 2)", () => mod.targetLinks([0, -1, 1, 2], 0, 1, 2), [[0, 2]]);
  testCase("targetLinks([-1, 2, -1], 0, 2, 2)", () => mod.targetLinks([-1, 2, -1], 0, 2, 2), [[0, 1]]);
}
