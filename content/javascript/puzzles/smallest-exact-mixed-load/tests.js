function run(mod, testCase) {
  testCase("mixedLoadPrice(9, [5, 2], [3, 2], 2)", () => mod.mixedLoadPrice(9, [5, 2], [3, 2], 2), 6);
  testCase("mixedLoadPrice(9, [5, 2], [3, 2], 0)", () => mod.mixedLoadPrice(9, [5, 2], [3, 2], 0), 4);
  testCase("mixedLoadPrice(0, [3, 10], [4, 2], 100)", () => mod.mixedLoadPrice(0, [3, 10], [4, 2], 100), 0);
  testCase("mixedLoadPrice(7, [3, 1], [5, 9], 0)", () => mod.mixedLoadPrice(7, [3, 1], [5, 9], 0), 3);
  testCase("mixedLoadPrice(6, [4, 2], [3, 4], 10)", () => mod.mixedLoadPrice(6, [4, 2], [3, 4], 10), 8);
  testCase("mixedLoadPrice(11, [3, 3], [5, 4], 7)", () => mod.mixedLoadPrice(11, [3, 3], [5, 4], 7), 10);
  testCase("mixedLoadPrice(2, [6, 9], [7, 6], 1)", () => mod.mixedLoadPrice(2, [6, 9], [7, 6], 1), 11);
}
