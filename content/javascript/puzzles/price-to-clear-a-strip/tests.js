function run(mod, testCase) {
  testCase("risePrice(\"aba\", [3, 5, 1])", () => mod.risePrice("aba", [3, 5, 1]), 0);
  testCase("risePrice(\"bbb\", [5, 2, 4])", () => mod.risePrice("bbb", [5, 2, 4]), 2);
  testCase("risePrice(\"a\", [2])", () => mod.risePrice("a", [2]), -1);
  testCase("risePrice(\"\", [])", () => mod.risePrice("", []), -1);
  testCase("risePrice(\"abc\", [1, 1, 1])", () => mod.risePrice("abc", [1, 1, 1]), 1);
  testCase("risePrice(\"cbb\", [1, 4, 0])", () => mod.risePrice("cbb", [1, 4, 0]), 0);
  testCase("risePrice(\"aab\", [9, 9, 9])", () => mod.risePrice("aab", [9, 9, 9]), 0);
  testCase("risePrice(\"ccc\", [7, 0, 3])", () => mod.risePrice("ccc", [7, 0, 3]), 0);
}
