function run(mod, testCase) {
  testCase("clearDustWindows(8, 2, 3, 5)", () => mod.clearDustWindows(8, 2, 3, 5), 4);
  testCase("clearDustWindows(4, 3, 2, 2)", () => mod.clearDustWindows(4, 3, 2, 2), 0);
  testCase("clearDustWindows(0, 1, 1, 7)", () => mod.clearDustWindows(0, 1, 1, 7), 0);
  testCase("clearDustWindows(6, 1, 2, 3)", () => mod.clearDustWindows(6, 1, 2, 3), 2);
  testCase("clearDustWindows(6, 2, 2, 20)", () => mod.clearDustWindows(6, 2, 2, 20), 6);
  testCase("clearDustWindows(10, 4, 1, 99)", () => mod.clearDustWindows(10, 4, 1, 99), 0);
  testCase("clearDustWindows(7, 7, 5, 7)", () => mod.clearDustWindows(7, 7, 5, 7), 0);
}
