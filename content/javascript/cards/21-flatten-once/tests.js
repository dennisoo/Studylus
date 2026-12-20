function run(mod, testCase) {
  testCase("flattenOnce([[1, 2], [3], []])", () => mod.flattenOnce([[1, 2], [3], []]), [1, 2, 3]);
  testCase("flattenOnce([])", () => mod.flattenOnce([]), []);
  testCase("flattenOnce([[1], [[2]]])", () => mod.flattenOnce([[1], [[2]]]), [1, [2]]);
}
