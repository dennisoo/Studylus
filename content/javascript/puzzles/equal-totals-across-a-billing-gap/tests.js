function run(mod, testCase) {
  testCase("equalBills([0, 2, 4], [0, 3, 5])", () => mod.equalBills([0, 2, 4], [0, 3, 5]), [2, 3, 4]);
  testCase("equalBills([0, 1, 1], [0, 1, 1])", () => mod.equalBills([0, 1, 1], [0, 1, 1]), []);
  testCase("equalBills([0, 6, 3], [0, 2, 8])", () => mod.equalBills([0, 6, 3], [0, 2, 8]), [0, 1, 3]);
  testCase("equalBills([100, 4, 2], [0, 1, 5])", () => mod.equalBills([100, 4, 2], [0, 1, 5]), []);
  testCase("equalBills([6, 2, 2], [2, 3, 4])", () => mod.equalBills([6, 2, 2], [2, 3, 4]), [0, 1, 2]);
  testCase("equalBills([0, 3, 3], [0, 2, 8])", () => mod.equalBills([0, 3, 3], [0, 2, 8]), [0, 2, 3]);
}
