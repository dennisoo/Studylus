function run(mod, testCase) {
  testCase("creditBeyond(9, 3, 7, 4)", () => mod.creditBeyond(9, 3, 7, 4), 12);
  testCase("creditBeyond(4, 5, 1, 6)", () => mod.creditBeyond(4, 5, 1, 6), 0);
  testCase("creditBeyond(0, 0, 9, 9)", () => mod.creditBeyond(0, 0, 9, 9), 0);
  testCase("creditBeyond(6, 3, 20, 2)", () => mod.creditBeyond(6, 3, 20, 2), 6);
  testCase("creditBeyond(6, 0, 1, 4)", () => mod.creditBeyond(6, 0, 1, 4), 0);
  testCase("creditBeyond(6, 2, 4, 0)", () => mod.creditBeyond(6, 2, 4, 0), 0);
}
