function run(mod, testCase) {
  testCase("spareRounds(16, 5, 2, 3)", () => mod.spareRounds(16, 5, 2, 3), 4);
  testCase("spareRounds(15, 5, 9, 3)", () => mod.spareRounds(15, 5, 9, 3), 3);
  testCase("spareRounds(0, 5, 9, 3)", () => mod.spareRounds(0, 5, 9, 3), 0);
  testCase("spareRounds(2, 5, 0, 3)", () => mod.spareRounds(2, 5, 0, 3), 0);
  testCase("spareRounds(3, 5, 0, 3)", () => mod.spareRounds(3, 5, 0, 3), 1);
  testCase("spareRounds(18, 5, 0, 3)", () => mod.spareRounds(18, 5, 0, 3), 4);
  testCase("spareRounds(16, 5, 1, 3)", () => mod.spareRounds(16, 5, 1, 3), 3);
}
