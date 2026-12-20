function run(mod, testCase) {
  testCase("describeValue(null)", () => mod.describeValue(null), "missing");
  testCase("describeValue(undefined)", () => mod.describeValue(undefined), "missing");
  testCase('describeValue("")', () => mod.describeValue(""), "empty");
  testCase("describeValue(0)", () => mod.describeValue(0), "zero");
  testCase("describeValue(false)", () => mod.describeValue(false), "ok");
  testCase('describeValue("hi")', () => mod.describeValue("hi"), "ok");
}
