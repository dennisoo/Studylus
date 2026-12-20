function run(mod, testCase) {
  testCase("joinWith('-', 'a', 'b', 'c')", () => mod.joinWith("-", "a", "b", "c"), "a-b-c");
  testCase("joinWith(',')", () => mod.joinWith(","), "");
  testCase("joinWith(':', 'one')", () => mod.joinWith(":", "one"), "one");
}
