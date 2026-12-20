function run(mod, testCase) {
  testCase("inkPrice(\"aba\", [3, 5, 1], [1])", () => mod.inkPrice("aba", [3, 5, 1], [1]), 1);
  testCase("inkPrice(\"aaa\", [2, 0, 3], [0, 2])", () => mod.inkPrice("aaa", [2, 0, 3], [0, 2]), -1);
  testCase("inkPrice(\"aa\", [3, 2], [])", () => mod.inkPrice("aa", [3, 2], []), 2);
  testCase("inkPrice(\"ab\", [7, 8], [0, 1, 1])", () => mod.inkPrice("ab", [7, 8], [0, 1, 1]), 0);
  testCase("inkPrice(\"aaa\", [0, 9, 6], [1])", () => mod.inkPrice("aaa", [0, 9, 6], [1]), 0);
  testCase("inkPrice(\"a\", [5], [])", () => mod.inkPrice("a", [5], []), -1);
  testCase("inkPrice(\"aaaa\", [1, 4, 2, 3], [0, 3])", () => mod.inkPrice("aaaa", [1, 4, 2, 3], [0, 3]), -1);
}
