function run(mod, testCase) {
  testCase("borrowChairs([5, 0, 0], [[0, 0, 1, 2], [0, 0, 2, 1], [1, 0, 0, 0]])", () => mod.borrowChairs([5, 0, 0], [[0, 0, 1, 2], [0, 0, 2, 1], [1, 0, 0, 0]]), [3, 2, 0]);
  testCase("borrowChairs([2, 0, 0], [[0, 0, 1, 2], [0, 1, 2, 2], [1, 0, 0, 0]])", () => mod.borrowChairs([2, 0, 0], [[0, 0, 1, 2], [0, 1, 2, 2], [1, 0, 0, 0]]), [0, 0, 2]);
  testCase("borrowChairs([0, 0], [])", () => mod.borrowChairs([0, 0], []), [0, 0]);
  testCase("borrowChairs([1, 0], [[0, 0, 1, 2]])", () => mod.borrowChairs([1, 0], [[0, 0, 1, 2]]), [1, 0]);
  testCase("borrowChairs([2, 0], [[0, 0, 1, 2], [1, 0, 0, 0]])", () => mod.borrowChairs([2, 0], [[0, 0, 1, 2], [1, 0, 0, 0]]), [2, 0]);
  testCase("borrowChairs([3, 0, 0], [[0, 0, 1, 2], [0, 0, 2, 1], [0, 2, 1, 1], [1, 0, 0, 0], [1, 2, 0, 0], [1, 0, 0, 0]])", () => mod.borrowChairs([3, 0, 0], [[0, 0, 1, 2], [0, 0, 2, 1], [0, 2, 1, 1], [1, 0, 0, 0], [1, 2, 0, 0], [1, 0, 0, 0]]), [1, 2, 0]);
}
