function run(mod, testCase) {
  testCase("heardKnocks(\"aa.aabb\")", () => mod.heardKnocks("aa.aabb"), "aab");
  testCase("heardKnocks(\"abbba\")", () => mod.heardKnocks("abbba"), "abba");
  testCase("heardKnocks(\"\")", () => mod.heardKnocks(""), "");
  testCase("heardKnocks(\"....\")", () => mod.heardKnocks("...."), "");
  testCase("heardKnocks(\"aa.aa\")", () => mod.heardKnocks("aa.aa"), "aa");
  testCase("heardKnocks(\"aaaaa\")", () => mod.heardKnocks("aaaaa"), "aaa");
  testCase("heardKnocks(\"abb....b\")", () => mod.heardKnocks("abb....b"), "abb");
}
