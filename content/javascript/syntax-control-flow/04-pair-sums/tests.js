function run(mod, testCase) {
  testCase("pairSums([1, 2, 3], [10, 20])", () => mod.pairSums([1, 2, 3], [10, 20]), [11, 22]);
  testCase("pairSums([], [1])", () => mod.pairSums([], [1]), []);
  testCase("pairSums([4, 5], [1, 2, 3])", () => mod.pairSums([4, 5], [1, 2, 3]), [5, 7]);
}
