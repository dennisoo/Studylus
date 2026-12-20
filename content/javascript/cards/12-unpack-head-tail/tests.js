function run(mod, testCase) {
  testCase("headAndTail([1, 2, 3])", () => mod.headAndTail([1, 2, 3]), [1, [2, 3]]);
  testCase("headAndTail([])", () => mod.headAndTail([]), null);
  testCase("headAndTail([9])", () => mod.headAndTail([9]), [9, []]);
}
