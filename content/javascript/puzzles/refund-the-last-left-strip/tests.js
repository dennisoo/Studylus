function run(mod, testCase) {
  testCase("stripRefund(5, 4, [2, 0, -1])", () => mod.stripRefund(5, 4, [2, 0, -1]), [4, 5]);
  testCase("stripRefund(5, 4, [2, 1, -1])", () => mod.stripRefund(5, 4, [2, 1, -1]), [3, 4]);
  testCase("stripRefund(3, 2, [])", () => mod.stripRefund(3, 2, []), [3, 2]);
  testCase("stripRefund(3, 2, [-1, 0, -1])", () => mod.stripRefund(3, 2, [-1, 0, -1]), [2, 3]);
  testCase("stripRefund(5, 4, [2, 0, 3, -1, -1])", () => mod.stripRefund(5, 4, [2, 0, 3, -1, -1]), [4, 5]);
  testCase("stripRefund(5, 4, [0, 3, 0, -1])", () => mod.stripRefund(5, 4, [0, 3, 0, -1]), [5, 4]);
  testCase("stripRefund(8, 5, [2, 0, 4, 0, -1, 1])", () => mod.stripRefund(8, 5, [2, 0, 4, 0, -1, 1]), [5, 5]);
}
