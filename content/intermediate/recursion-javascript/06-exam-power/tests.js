function run(mod, testCase) {
  testCase("power(2, 5)", () => mod.power(2, 5), 32);
  testCase("power(3, 0)", () => mod.power(3, 0), 1);
  testCase("power(5, 1)", () => mod.power(5, 1), 5);
  testCase("power(3, 3)", () => mod.power(3, 3), 27);
}
