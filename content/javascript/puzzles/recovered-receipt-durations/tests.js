function run(mod, testCase) {
  testCase("recoverUnits(13, 3, 2)", () => mod.recoverUnits(13, 3, 2), [5]);
  testCase("recoverUnits(0, 0, 0)", () => mod.recoverUnits(0, 0, 0), []);
  testCase("recoverUnits(5, 0, 9)", () => mod.recoverUnits(5, 0, 9), []);
  testCase("recoverUnits(9, 1, 7)", () => mod.recoverUnits(9, 1, 7), [9]);
  testCase("recoverUnits(12, 3, 7)", () => mod.recoverUnits(12, 3, 7), [4, 5]);
  testCase("recoverUnits(12, 3, 0)", () => mod.recoverUnits(12, 3, 0), [4]);
  testCase("recoverUnits(4, 4, 0)", () => mod.recoverUnits(4, 4, 0), [1]);
}
