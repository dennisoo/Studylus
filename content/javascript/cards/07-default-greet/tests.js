function run(mod, testCase) {
  testCase("greet('Ada')", () => mod.greet("Ada"), "Hello, Ada!");
  testCase("greet()", () => mod.greet(), "Hello, friend!");
  testCase("greet(undefined)", () => mod.greet(undefined), "Hello, friend!");
}
