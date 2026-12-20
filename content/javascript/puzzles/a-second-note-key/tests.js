function run(mod, testCase) {
  testCase("shortKey(\"ababa\", \"baba\")", () => mod.shortKey("ababa", "baba"), "abab");
  testCase("shortKey(\"abc\", \"cb\")", () => mod.shortKey("abc", "cb"), "bc");
  testCase("shortKey(\"ab\", \"baba\")", () => mod.shortKey("ab", "baba"), "");
  testCase("shortKey(\"\", \"xyz\")", () => mod.shortKey("", "xyz"), "");
  testCase("shortKey(\"xyz\", \"\")", () => mod.shortKey("xyz", ""), "");
  testCase("shortKey(\"ba\", \"aaabbb\")", () => mod.shortKey("ba", "aaabbb"), "ba");
  testCase("shortKey(\"bc\", \"bcb\")", () => mod.shortKey("bc", "bcb"), "");
  testCase("shortKey(\"abc\", \"cba\")", () => mod.shortKey("abc", "cba"), "ab");
  testCase("shortKey(\"abac\", \"caba\")", () => mod.shortKey("abac", "caba"), "ac");
}
