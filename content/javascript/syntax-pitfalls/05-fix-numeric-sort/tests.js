function run(mod, testCase) {
  testCase("sortAscending([10, 2, 1])", () => mod.sortAscending([10, 2, 1]), [1, 2, 10]);
  testCase("sortAscending([-2, -10, 3])", () => mod.sortAscending([-2, -10, 3]), [-10, -2, 3]);
  testCase("sortAscending([])", () => mod.sortAscending([]), []);
}
