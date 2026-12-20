function run(mod, testCase) {
  testCase("falseOverlays([\"aa\", \"ab\"], [\"aa\"])", () => mod.falseOverlays(["aa", "ab"], ["aa"]), 4);
  testCase("falseOverlays([\"ab\", \"bb\"], [\"?a\", \"bb\"])", () => mod.falseOverlays(["ab", "bb"], ["?a", "bb"]), 1);
  testCase("falseOverlays([], [\"a\"])", () => mod.falseOverlays([], ["a"]), 0);
  testCase("falseOverlays([\"ab\", \"bc\"], [\"?\"])", () => mod.falseOverlays(["ab", "bc"], ["?"]), 0);
  testCase("falseOverlays([\"aba\"], [\"b\"])", () => mod.falseOverlays(["aba"], ["b"]), 8);
  testCase("falseOverlays([\"abb\"], [\"aa\"])", () => mod.falseOverlays(["abb"], ["aa"]), 2);
  testCase("falseOverlays([\"a\"], [\"a\", \"b\"])", () => mod.falseOverlays(["a"], ["a", "b"]), 0);
}
