function run(mod, testCase) {
  testCase('bestValue([[2, 3], [3, 4], [4, 5]], 5)', () => mod.bestValue([[2, 3], [3, 4], [4, 5]], 5), 7);
  testCase('bestValue([[5, 10]], 4)', () => mod.bestValue([[5, 10]], 4), 0);
  testCase('bestValue([], 10)', () => mod.bestValue([], 10), 0);
  testCase('bestValue([[5, 10]], 5)', () => mod.bestValue([[5, 10]], 5), 10);
  testCase('bestValue([[1, 10]], 3)', () => mod.bestValue([[1, 10]], 3), 10);
  testCase('bestValue([[4, 7], [2, 4], [2, 4]], 4)', () => mod.bestValue([[4, 7], [2, 4], [2, 4]], 4), 8);
  testCase('bestValue([[3, 9], [2, 5], [2, 5]], 4)', () => mod.bestValue([[3, 9], [2, 5], [2, 5]], 4), 10);
  testCase('bestValue([[1, 1]], 0)', () => mod.bestValue([[1, 1]], 0), 0);
  testCase('bestValue([[3, 4], [4, 5], [7, 10]], 7)', () => mod.bestValue([[3, 4], [4, 5], [7, 10]], 7), 10);
  testCase('bestValue([[1, 2], [2, 3], [3, 1]], 9)', () => mod.bestValue([[1, 2], [2, 3], [3, 1]], 9), 6);
  testCase('bestValue([[1, 1], [5, 10], [4, 7], [4, 7]], 8)', () => mod.bestValue([[1, 1], [5, 10], [4, 7], [4, 7]], 8), 14);
  testCase("Input stays unchanged", () => {
    const value = [[3, 1], [1, 2]];
    const result = mod.bestValue(value, 4);
    return [result, value];
  }, [3, [[3, 1], [1, 2]]]);
}
function grow(mod, size) {
  return mod.bestValue(Array.from({ length: size }, (_, i) => [1 + (i % 3), 1 + (i % 5)]), size);
}
