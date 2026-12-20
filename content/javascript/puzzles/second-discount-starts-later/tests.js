function run(mod, testCase) {
  testCase("stampBill(8, [2, 5, 6, 1], [4, 2, 8, 7], 1)", () => mod.stampBill(8, [2, 5, 6, 1], [4, 2, 8, 7], 1), 9);
  testCase("stampBill(3, [2, 9, 1, 1], [4, 3, 1, 1], 0)", () => mod.stampBill(3, [2, 9, 1, 1], [4, 3, 1, 1], 0), -1);
  testCase("stampBill(0, [1, 0, 9, 0], [1, 0, 8, 0], 4)", () => mod.stampBill(0, [1, 0, 9, 0], [1, 0, 8, 0], 4), 0);
  testCase("stampBill(6, [2, 1, 8, 1], [4, 1, 7, 2], 1)", () => mod.stampBill(6, [2, 1, 8, 1], [4, 1, 7, 2], 1), 15);
  testCase("stampBill(6, [2, 2, 100, 1], [1, 2, 100, 1], 0)", () => mod.stampBill(6, [2, 2, 100, 1], [1, 2, 100, 1], 0), 4);
  testCase("stampBill(10, [2, 2, 1, 0], [3, 1, 1, 0], 0)", () => mod.stampBill(10, [2, 2, 1, 0], [3, 1, 1, 0], 0), -1);
}
