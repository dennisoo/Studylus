function run(mod, testCase) {
  testCase("liftedCuts(\"abcd\", \"cdax\")", () => mod.liftedCuts("abcd", "cdax"), [2]);
  testCase("liftedCuts(\"aaaa\", \"aaba\")", () => mod.liftedCuts("aaaa", "aaba"), [1, 2, 3]);
  testCase("liftedCuts(\"ab\", \"ba\")", () => mod.liftedCuts("ab", "ba"), []);
  testCase("liftedCuts(\"\", \"\")", () => mod.liftedCuts("", ""), []);
  testCase("liftedCuts(\"ba\", \"aa\")", () => mod.liftedCuts("ba", "aa"), [1]);
  testCase("liftedCuts(\"a\", \"b\")", () => mod.liftedCuts("a", "b"), []);
  testCase("liftedCuts(\"abc\", \"zzz\")", () => mod.liftedCuts("abc", "zzz"), []);
}
