function run(mod, testCase) {
  testCase("penScore([3, 3, 7, 2, 9])", () => mod.penScore([3, 3, 7, 2, 9]), 5);
  testCase("penScore([2, 8, 1, 1])", () => mod.penScore([2, 8, 1, 1]), 3);
  testCase("penScore([])", () => mod.penScore([]), 0);
  testCase("penScore([9])", () => mod.penScore([9]), 0);
  testCase("penScore([3, 3, 7, 7, 4, 5, 8, 8])", () => mod.penScore([3, 3, 7, 7, 4, 5, 8, 8]), 15);
  testCase("penScore([1, 2, 2, 2, 3, 3])", () => mod.penScore([1, 2, 2, 2, 3, 3]), 3);
  testCase("penScore([0, 0, 4, 4])", () => mod.penScore([0, 0, 4, 4]), 0);
}
