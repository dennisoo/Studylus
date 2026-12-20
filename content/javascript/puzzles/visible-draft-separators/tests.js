function run(mod, testCase) {
  testCase("draftFields(\"a,*b,c,*d,\")", () => mod.draftFields("a,*b,c,*d,"), ["a,*b", "c,*d", ""]);
  testCase("draftFields(\"*,,**x\")", () => mod.draftFields("*,,**x"), ["*", ",**x"]);
  testCase("draftFields(\"\")", () => mod.draftFields(""), [""]);
  testCase("draftFields(\"*,*,*,\")", () => mod.draftFields("*,*,*,"), ["*", "*", "*", ""]);
  testCase("draftFields(\"a**,,z\")", () => mod.draftFields("a**,,z"), ["a**,,z"]);
  testCase("draftFields(\"*a*,,*b,c\")", () => mod.draftFields("*a*,,*b,c"), ["*a*,,*b", "c"]);
  testCase("draftFields(\"*,*\")", () => mod.draftFields("*,*"), ["*", "*"]);
}
