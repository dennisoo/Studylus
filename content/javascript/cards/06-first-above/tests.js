function run(mod, testCase) {
  testCase("firstAbove([2, 8, 5], 4)", () => mod.firstAbove([2, 8, 5], 4), 8);
  testCase("firstAbove([1, 4], 4)", () => mod.firstAbove([1, 4], 4), null);
  testCase("firstAbove([], 0)", () => mod.firstAbove([], 0), null);
}
