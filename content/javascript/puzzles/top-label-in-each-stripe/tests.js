function run(mod, testCase) {
  testCase("topStripe([\"ab.\", \"a.c\", \"bdc\"])", () => mod.topStripe(["ab.", "a.c", "bdc"]), ["a", "b", "-"]);
  testCase("topStripe([\"a\", \".\", \"a\"])", () => mod.topStripe(["a", ".", "a"]), ["-"]);
  testCase("topStripe([])", () => mod.topStripe([]), []);
  testCase("topStripe([\"...\"])", () => mod.topStripe(["..."]), ["-", "-", "-"]);
  testCase("topStripe([\".x\", \"a.\", \"b.\"])", () => mod.topStripe([".x", "a.", "b."]), ["a", "-"]);
  testCase("topStripe([\"aa\", \"ba\", \"ab\"])", () => mod.topStripe(["aa", "ba", "ab"]), ["a", "a"]);
  testCase("topStripe([\"a.\", \".b\", \"a.\"])", () => mod.topStripe(["a.", ".b", "a."]), ["-", "-"]);
}
