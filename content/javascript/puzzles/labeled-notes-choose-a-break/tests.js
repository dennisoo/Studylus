function run(mod, testCase) {
  testCase("exclusiveBreak([\"a\", \"b\", \"a\", \"c\"])", () => mod.exclusiveBreak(["a", "b", "a", "c"]), 2);
  testCase("exclusiveBreak([\"a\", \"a\", \"a\"])", () => mod.exclusiveBreak(["a", "a", "a"]), 2);
  testCase("exclusiveBreak([])", () => mod.exclusiveBreak([]), -1);
  testCase("exclusiveBreak([\"a\"])", () => mod.exclusiveBreak(["a"]), -1);
  testCase("exclusiveBreak([\"a\", \"b\"])", () => mod.exclusiveBreak(["a", "b"]), 1);
  testCase("exclusiveBreak([\"a\", \"a\", \"b\"])", () => mod.exclusiveBreak(["a", "a", "b"]), 2);
  testCase("exclusiveBreak([\"a\", \"b\", \"c\", \"b\", \"a\"])", () => mod.exclusiveBreak(["a", "b", "c", "b", "a"]), 3);
}
