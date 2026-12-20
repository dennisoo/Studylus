function run(mod, testCase) {
  testCase("isPresent(0)", () => mod.isPresent(0), true);
  testCase("isPresent('')", () => mod.isPresent(""), true);
  testCase("isPresent(false)", () => mod.isPresent(false), true);
  testCase("isPresent(null)", () => mod.isPresent(null), false);
  testCase("isPresent(undefined)", () => mod.isPresent(undefined), false);
}
