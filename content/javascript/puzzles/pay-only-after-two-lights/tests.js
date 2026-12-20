function run(mod, testCase) {
  testCase("lightPayments([1, 1, 2, 2, 1, 2, 1, 1, 2])", () => mod.lightPayments([1, 1, 2, 2, 1, 2, 1, 1, 2]), [2, 0, 0, 2]);
  testCase("lightPayments([1, 1, 0, 2])", () => mod.lightPayments([1, 1, 0, 2]), [0]);
  testCase("lightPayments([])", () => mod.lightPayments([]), []);
  testCase("lightPayments([2, 2, 2])", () => mod.lightPayments([2, 2, 2]), [0, 0, 0]);
  testCase("lightPayments([1, 2, 1, 2, 2])", () => mod.lightPayments([1, 2, 1, 2, 2]), [0, 2, 0]);
  testCase("lightPayments([1, 1, 1, 2, 1, 2])", () => mod.lightPayments([1, 1, 1, 2, 1, 2]), [2, 0]);
  testCase("lightPayments([0, 0, 1, 2])", () => mod.lightPayments([0, 0, 1, 2]), [0]);
}
