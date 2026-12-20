function run(mod, testCase) {
  testCase("makeClamp(0, 10)(15)", () => mod.makeClamp(0, 10)(15), 10);
  testCase("makeClamp(0, 10)(-3)", () => mod.makeClamp(0, 10)(-3), 0);
  testCase("makeClamp(0, 10)(4)", () => mod.makeClamp(0, 10)(4), 4);
}
