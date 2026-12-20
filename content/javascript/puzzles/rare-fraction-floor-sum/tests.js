function run(mod, testCase) {
  testCase("stairInk(3, 9, 4, 2)", () => mod.stairInk(3, 9, 4, 2), 2);
  testCase("stairInk(7, 7, 4, 2)", () => mod.stairInk(7, 7, 4, 2), 1);
  testCase("stairInk(8, 3, 4, 0)", () => mod.stairInk(8, 3, 4, 0), 0);
  testCase("stairInk(0, 16, 5, 5)", () => mod.stairInk(0, 16, 5, 5), 0);
  testCase("stairInk(0, 4, 1, 0)", () => mod.stairInk(0, 4, 1, 0), 10);
  testCase("stairInk(6, 14, 4, 1)", () => mod.stairInk(6, 14, 4, 1), 14);
  testCase("stairInk(9999999, 10000000, 1, 0)", () => mod.stairInk(9999999, 10000000, 1, 0), 19999999);
  testCase("stairInk(0, 99999999, 10, 9)", () => mod.stairInk(0, 99999999, 10, 9), 49999995000000);
  testCase("stairInk(0, 100000000, 1, 0)", () => mod.stairInk(0, 100000000, 1, 0), 5000000050000000);
}
