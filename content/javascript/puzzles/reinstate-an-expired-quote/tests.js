function run(mod, testCase) {
  testCase("restoreQuotes([5, 2], [[0, 0], [0, 1], [1, 3], [1, 9]])", () => mod.restoreQuotes([5, 2], [[0, 0], [0, 1], [1, 3], [1, 9]]), [[2, 5], [5, 2]]);
  testCase("restoreQuotes([5], [[0, 0], [2, 7], [1, 9]])", () => mod.restoreQuotes([5], [[0, 0], [2, 7], [1, 9]]), [[-1], [7]]);
  testCase("restoreQuotes([], [[1, 4], [2, 2]])", () => mod.restoreQuotes([], [[1, 4], [2, 2]]), [[-1], []]);
  testCase("restoreQuotes([5, 7], [[0, 0], [0, 1], [1, 6], [1, 8]])", () => mod.restoreQuotes([5, 7], [[0, 0], [0, 1], [1, 6], [1, 8]]), [[5, 7], [5, 7]]);
  testCase("restoreQuotes([1, 2], [[0, 0], [0, 1], [2, 5], [1, 9], [0, 0], [1, 1]])", () => mod.restoreQuotes([1, 2], [[0, 0], [0, 1], [2, 5], [1, 9], [0, 0], [1, 1]]), [[2, 1], [1, 2]]);
  testCase("restoreQuotes([-1], [[0, 0], [1, 1], [2, 0], [0, 0], [1, 0]])", () => mod.restoreQuotes([-1], [[0, 0], [1, 1], [2, 0], [0, 0], [1, 0]]), [[-1, 0], [0]]);
  testCase("restoreQuotes([9], [[0, 0], [2, 2], [0, 0], [1, 1], [1, 9]])", () => mod.restoreQuotes([9], [[0, 0], [2, 2], [0, 0], [1, 1], [1, 9]]), [[-1, 2], [2]]);
}
