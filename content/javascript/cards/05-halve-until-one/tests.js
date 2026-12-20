function run(mod, testCase) {
  testCase("halveSteps(8)", () => mod.halveSteps(8), 3);
  testCase("halveSteps(1)", () => mod.halveSteps(1), 0);
  testCase("halveSteps(5)", () => mod.halveSteps(5), 2);
}
