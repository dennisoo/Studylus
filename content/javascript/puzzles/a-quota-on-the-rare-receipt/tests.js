function run(mod, testCase) {
  testCase("rareReceipts(0, 25, 2)", () => mod.rareReceipts(0, 25, 2), 2);
  testCase("rareReceipts(100, 145, 5)", () => mod.rareReceipts(100, 145, 5), 1);
  testCase("rareReceipts(0, 0, 0)", () => mod.rareReceipts(0, 0, 0), 1);
  testCase("rareReceipts(100, 999, 2)", () => mod.rareReceipts(100, 999, 2), 1);
  testCase("rareReceipts(99, 121, 4)", () => mod.rareReceipts(99, 121, 4), 1);
  testCase("rareReceipts(0, 1000000000000, 108)", () => mod.rareReceipts(0, 1000000000000, 108), 1);
  testCase("rareReceipts(10, 200, 0)", () => mod.rareReceipts(10, 200, 0), 0);
}
