function run(mod, testCase) {
  testCase("sumAll([2, 4, 6])", () => mod.sumAll([2, 4, 6]), 12);
  testCase("sumAll([])", () => mod.sumAll([]), 0);
  testCase("sumAll([-3, 10])", () => mod.sumAll([-3, 10]), 7);
}
