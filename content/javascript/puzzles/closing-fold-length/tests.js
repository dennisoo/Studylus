function run(mod, testCase) {
  testCase("foldMatches(\"ab//ca/db/ad\")", () => mod.foldMatches("ab//ca/db/ad"), 2);
  testCase("foldMatches(\"a///a/aa\")", () => mod.foldMatches("a///a/aa"), 2);
  testCase("foldMatches(\"\")", () => mod.foldMatches(""), 0);
  testCase("foldMatches(\"///\")", () => mod.foldMatches("///"), 0);
  testCase("foldMatches(\"//ab///\")", () => mod.foldMatches("//ab///"), 0);
  testCase("foldMatches(\"xy/zx\")", () => mod.foldMatches("xy/zx"), 1);
  testCase("foldMatches(\"ab/xb\")", () => mod.foldMatches("ab/xb"), 0);
}
