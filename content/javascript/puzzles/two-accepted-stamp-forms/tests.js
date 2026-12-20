function run(mod, testCase) {
  testCase("stampForms([\"ab\", \"cat\"], [\"abba\", \"catm\", \"outac\"])", () => mod.stampForms(["ab", "cat"], ["abba", "catm", "outac"]), "cat");
  testCase("stampForms([\"ab\"], [\"abxx\", \"xxba\"])", () => mod.stampForms(["ab"], ["abxx", "xxba"]), "ab");
  testCase("stampForms([\"ab\"], [\"abba\"])", () => mod.stampForms(["ab"], ["abba"]), "");
  testCase("stampForms([\"ab\"], [\"abba\", \"abba\"])", () => mod.stampForms(["ab"], ["abba", "abba"]), "ab");
  testCase("stampForms([\"a\"], [])", () => mod.stampForms(["a"], []), "");
  testCase("stampForms([\"abc\", \"xy\"], [\"abc\", \"byx\", \"xyo\"])", () => mod.stampForms(["abc", "xy"], ["abc", "byx", "xyo"]), "xy");
  testCase("stampForms([\"ab\"], [\"abba\", \"abxx\"])", () => mod.stampForms(["ab"], ["abba", "abxx"]), "ab");
}
