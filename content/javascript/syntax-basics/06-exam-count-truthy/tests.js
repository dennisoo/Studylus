function run(mod, testCase) {
  testCase("countTruthy([0, 'a', '', 1, null, true])", () => mod.countTruthy([0, "a", "", 1, null, true]), 3);
  testCase("countTruthy([])", () => mod.countTruthy([]), 0);
  testCase("countTruthy([false, undefined, NaN, '0'])", () => mod.countTruthy([false, undefined, NaN, "0"]), 1);
}
