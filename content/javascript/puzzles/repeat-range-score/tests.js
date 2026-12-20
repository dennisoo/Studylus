function run(mod, testCase) {
  testCase("rangeInk(-2, 3, 4)", () => mod.rangeInk(-2, 3, 4), 8);
  testCase("rangeInk(2, 5, 3)", () => mod.rangeInk(2, 5, 3), 3);
  testCase("rangeInk(0, 0, 4)", () => mod.rangeInk(0, 0, 4), 0);
  testCase("rangeInk(4, -2, 7)", () => mod.rangeInk(4, -2, 7), 0);
  testCase("rangeInk(-4, -3, 4)", () => mod.rangeInk(-4, -3, 4), 0);
  testCase("rangeInk(-1, 0, 4)", () => mod.rangeInk(-1, 0, 4), 3);
  testCase("rangeInk(1, 4, 1)", () => mod.rangeInk(1, 4, 1), 0);
}
