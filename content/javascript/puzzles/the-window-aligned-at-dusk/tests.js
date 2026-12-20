function run(mod, testCase) {
  testCase("duskWindow([\"abb\", \"baa\"], [\"aB\"])", () => mod.duskWindow(["abb", "baa"], ["aB"]), [0, 0]);
  testCase("duskWindow([\"ab\", \"ba\"], [\"AB\"])", () => mod.duskWindow(["ab", "ba"], ["AB"]), []);
  testCase("duskWindow([], [\"A\"])", () => mod.duskWindow([], ["A"]), []);
  testCase("duskWindow([\"a\"], [\".\"])", () => mod.duskWindow(["a"], ["."]), []);
  testCase("duskWindow([\"ab\", \"ba\"], [\"B\"])", () => mod.duskWindow(["ab", "ba"], ["B"]), [0, 1]);
  testCase("duskWindow([\"abc\", \"abc\"], [\"a.B\"])", () => mod.duskWindow(["abc", "abc"], ["a.B"]), []);
  testCase("duskWindow([\"abc\", \"bac\"], [\"AC\"])", () => mod.duskWindow(["abc", "bac"], ["AC"]), [0, 0]);
}
