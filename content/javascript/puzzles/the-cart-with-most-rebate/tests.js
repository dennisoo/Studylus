function run(mod, testCase) {
  testCase("cartRebates([[0, 6, 3], [0, 3, 1], [1, 3, 4]], 3, [8, 2])", () => mod.cartRebates([[0, 6, 3], [0, 3, 1], [1, 3, 4]], 3, [8, 2]), [33, 28]);
  testCase("cartRebates([[0, 2, 9], [0, 2, 1]], 3, [20])", () => mod.cartRebates([[0, 2, 9], [0, 2, 1]], 3, [20]), [0, 0]);
  testCase("cartRebates([], 2, [9])", () => mod.cartRebates([], 2, [9]), [0, 0]);
  testCase("cartRebates([[3, 4, 2], [3, 10, 0]], 2, [0, 0, 0, 99])", () => mod.cartRebates([[3, 4, 2], [3, 10, 0]], 2, [0, 0, 0, 99]), [8, 8]);
  testCase("cartRebates([[7, 5, 3]], 2, [])", () => mod.cartRebates([[7, 5, 3]], 2, []), [12, 12]);
  testCase("cartRebates([[0, 5, 4], [1, 7, 3]], 3, [20, 1])", () => mod.cartRebates([[0, 5, 4], [1, 7, 3]], 3, [20, 1]), [30, 17]);
}
