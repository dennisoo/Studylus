function run(mod, testCase) {
  testCase("maxValid([NaN, -10, '99', -3])", () => mod.maxValid([NaN, -10, "99", -3]), -3);
  testCase("maxValid([NaN, null])", () => mod.maxValid([NaN, null]), null);
  testCase("maxValid([])", () => mod.maxValid([]), null);
  testCase("maxValid([0, -1])", () => mod.maxValid([0, -1]), 0);
}
