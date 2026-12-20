function run(mod, testCase) {
  testCase("factorial(4)", () => mod.factorial(4), 24);
  testCase("factorial(0)", () => mod.factorial(0), 1);
  testCase("factorial(1)", () => mod.factorial(1), 1);
  testCase("factorial(5)", () => mod.factorial(5), 120);
}
