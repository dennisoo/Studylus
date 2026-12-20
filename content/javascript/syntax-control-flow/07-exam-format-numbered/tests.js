function run(mod, testCase) {
  testCase("formatNumbered(['a', 'b'])", () => mod.formatNumbered(["a", "b"]), ["1. a", "2. b"]);
  testCase("formatNumbered([])", () => mod.formatNumbered([]), []);
  testCase("formatNumbered(['only'])", () => mod.formatNumbered(["only"]), ["1. only"]);
}
