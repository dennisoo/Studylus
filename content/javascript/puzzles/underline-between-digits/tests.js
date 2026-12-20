function run(mod, testCase) {
  testCase("underlineDigits(\"\")", () => mod.underlineDigits(""), "");
  testCase("underlineDigits(\"7\")", () => mod.underlineDigits("7"), "7");
  testCase("underlineDigits(\"004\")", () => mod.underlineDigits("004"), "0_0_4");
  testCase("underlineDigits(\"A12/B345\")", () => mod.underlineDigits("A12/B345"), "A1_2/B3_4_5");
  testCase("underlineDigits(\"1_2 3.4\")", () => mod.underlineDigits("1_2 3.4"), "1_2 3.4");
  testCase("underlineDigits(\"8٤7\")", () => mod.underlineDigits("8٤7"), "8٤7");
  testCase("underlineDigits(\"12🙂34\")", () => mod.underlineDigits("12🙂34"), "1_2🙂3_4");
  testCase("underlineDigits(\"✦\")", () => mod.underlineDigits("✦"), "✦");
  testCase("underlineDigits(\"9\\n0\")", () => mod.underlineDigits("9\n0"), "9\n0");
}
