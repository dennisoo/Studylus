function run(mod, testCase) {
  testCase("encodeRuns('aaabbc')", () => mod.encodeRuns("aaabbc"), "a3b2c1");
  testCase("encodeRuns('')", () => mod.encodeRuns(""), "");
  testCase("encodeRuns('abba')", () => mod.encodeRuns("abba"), "a1b2a1");
  testCase("encodeRuns('x')", () => mod.encodeRuns("x"), "x1");
}
