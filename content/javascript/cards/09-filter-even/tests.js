function run(mod, testCase) {
  testCase("filterEven([1, 2, 3, 4])", () => mod.filterEven([1, 2, 3, 4]), [2, 4]);
  testCase("filterEven([1, 3])", () => mod.filterEven([1, 3]), []);
  testCase("filterEven([-2, 0, 5])", () => mod.filterEven([-2, 0, 5]), [-2, 0]);
}
