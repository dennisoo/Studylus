function run(mod, testCase) {
  testCase("seamIndex(\"a|b|b\")", () => mod.seamIndex("a|b|b"), 3);
  testCase("seamIndex(\"\")", () => mod.seamIndex(""), -1);
  testCase("seamIndex(\"|\")", () => mod.seamIndex("|"), -1);
  testCase("seamIndex(\"||\")", () => mod.seamIndex("||"), -1);
  testCase("seamIndex(\"|||\")", () => mod.seamIndex("|||"), 1);
  testCase("seamIndex(\"A|a\")", () => mod.seamIndex("A|a"), -1);
  testCase("seamIndex(\"x|x|x\")", () => mod.seamIndex("x|x|x"), 1);
  testCase("seamIndex(\"|x|\")", () => mod.seamIndex("|x|"), -1);
}
