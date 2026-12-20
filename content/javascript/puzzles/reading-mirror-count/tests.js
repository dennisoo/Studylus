function run(mod, testCase) {
  testCase("mirrorTicks(0, 1, 6, 0, 8)", () => mod.mirrorTicks(0, 1, 6, 0, 8), 3);
  testCase("mirrorTicks(2, 0, 4, 0, 9)", () => mod.mirrorTicks(2, 0, 4, 0, 9), 9);
  testCase("mirrorTicks(0, 1, 5, 0, 10)", () => mod.mirrorTicks(0, 1, 5, 0, 10), 2);
  testCase("mirrorTicks(-1, -1, 4, 1, 5)", () => mod.mirrorTicks(-1, -1, 4, 1, 5), 3);
  testCase("mirrorTicks(1, 1, 3, 1, 0)", () => mod.mirrorTicks(1, 1, 3, 1, 0), 0);
  testCase("mirrorTicks(2, 2, 6, 1, 7)", () => mod.mirrorTicks(2, 2, 6, 1, 7), 2);
  testCase("mirrorTicks(12, -9, 1, 0, 1000000000)", () => mod.mirrorTicks(12, -9, 1, 0, 1000000000), 1000000000);
}
