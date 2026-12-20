function run(mod, testCase) {
  testCase("mergeIntervals([[1, 3], [8, 10], [2, 6]])", () => mod.mergeIntervals([[1, 3], [8, 10], [2, 6]]), [[1, 6], [8, 10]]);
  testCase("mergeIntervals([[1, 4], [4, 5]])", () => mod.mergeIntervals([[1, 4], [4, 5]]), [[1, 5]]);
  testCase("mergeIntervals([])", () => mod.mergeIntervals([]), []);
  testCase("mergeIntervals([[1, 10], [2, 5]])", () => mod.mergeIntervals([[1, 10], [2, 5]]), [[1, 10]]);
  testCase("Input stays unchanged", () => {
    const value = [[2, 6], [1, 3]];
    const result = mod.mergeIntervals(value);
    return [result, value];
  }, [[[1, 6]], [[2, 6], [1, 3]]]);
}
