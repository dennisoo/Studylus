function run(mod, testCase) {
  testCase("hollowPairs(\"abbcc\")", () => mod.hollowPairs("abbcc"), 1);
  testCase("hollowPairs(\"bbb\")", () => mod.hollowPairs("bbb"), 2);
  testCase("hollowPairs(\"aa\")", () => mod.hollowPairs("aa"), 0);
  testCase("hollowPairs(\"\")", () => mod.hollowPairs(""), 0);
  testCase("hollowPairs(\"bb\")", () => mod.hollowPairs("bb"), 1);
  testCase("hollowPairs(\"abbba\")", () => mod.hollowPairs("abbba"), 0);
  testCase("hollowPairs(\"abbc\")", () => mod.hollowPairs("abbc"), 0);
  testCase("hollowPairs(\"bbabbb\")", () => mod.hollowPairs("bbabbb"), 1);
  testCase("hollowPairs(\"bccd\")", () => mod.hollowPairs("bccd"), 1);
}
