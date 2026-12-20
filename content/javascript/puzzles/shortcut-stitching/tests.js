function run(mod, testCase) {
  testCase("starSplices(\"a*b\", [\"a*\",\"*b\",\"a*b\"])", () => mod.starSplices("a*b", ["a*","*b","a*b"]), 3);
  testCase("starSplices(\"*\", [\"*\"])", () => mod.starSplices("*", ["*"]), 0);
  testCase("starSplices(\"*\", [\"*\",\"*\",\"*\"])", () => mod.starSplices("*", ["*","*","*"]), 6);
  testCase("starSplices(\"ab\", [\"a\",\"ab\",\"b\"])", () => mod.starSplices("ab", ["a","ab","b"]), 0);
  testCase("starSplices(\"a**b\", [\"a**\",\"**b\",\"*b\"])", () => mod.starSplices("a**b", ["a**","**b","*b"]), 1);
  testCase("starSplices(\"\", [\"*\"])", () => mod.starSplices("", ["*"]), 0);
  testCase("starSplices(\"a*b*c\", [\"a*b\",\"b*c\",\"*b*c\",\"a*b*\",\"*c\",\"x\"])", () => mod.starSplices("a*b*c", ["a*b","b*c","*b*c","a*b*","*c","x"]), 3);
  testCase("starSplices(\"a*b\", [])", () => mod.starSplices("a*b", []), 0);
}
