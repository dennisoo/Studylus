function run(mod, testCase) {
  testCase("roundedCharges([7, 7, 5, 4], 5)", () => mod.roundedCharges([7, 7, 5, 4], 5), 20);
  testCase("roundedCharges([0, 1, 1], 3)", () => mod.roundedCharges([0, 1, 1], 3), 3);
  testCase("roundedCharges([], 5)", () => mod.roundedCharges([], 5), 0);
  testCase("roundedCharges([5, 5, 5], 5)", () => mod.roundedCharges([5, 5, 5], 5), 15);
  testCase("roundedCharges([4, 4, 4], 5)", () => mod.roundedCharges([4, 4, 4], 5), 10);
  testCase("roundedCharges([0, 8, 2], 3)", () => mod.roundedCharges([0, 8, 2], 3), 9);
  testCase("roundedCharges([6], 4)", () => mod.roundedCharges([6], 4), 8);
}
