function run(mod, testCase) {
  testCase("sumTo(4)", () => mod.sumTo(4), 10);
  testCase("sumTo(0)", () => mod.sumTo(0), 0);
  testCase("sumTo(1)", () => mod.sumTo(1), 1);
  testCase("sumTo(6)", () => mod.sumTo(6), 21);
}
