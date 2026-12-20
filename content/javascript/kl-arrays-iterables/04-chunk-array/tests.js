function run(mod, testCase) {
  testCase("chunkArray([1, 2, 3, 4, 5], 2)", () => mod.chunkArray([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  testCase("chunkArray([], 3)", () => mod.chunkArray([], 3), []);
  testCase("chunkArray([1, 2, 3, 4], 2)", () => mod.chunkArray([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
}
