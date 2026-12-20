function run(mod, testCase) {
  testCase("eligibleNotch(8, 12, 4)", () => mod.eligibleNotch(8, 12, 4), 9);
  testCase("eligibleNotch(5, 5, 4)", () => mod.eligibleNotch(5, 5, 4), -1);
  testCase("eligibleNotch(0, 0, 1)", () => mod.eligibleNotch(0, 0, 1), -1);
  testCase("eligibleNotch(6, 9, 1)", () => mod.eligibleNotch(6, 9, 1), 7);
  testCase("eligibleNotch(3, 7, 4)", () => mod.eligibleNotch(3, 7, 4), 3);
  testCase("eligibleNotch(4, 6, 4)", () => mod.eligibleNotch(4, 6, 4), 4);
  testCase("eligibleNotch(1000000000, 1000000000, 1000)", () => mod.eligibleNotch(1000000000, 1000000000, 1000), -1);
}
