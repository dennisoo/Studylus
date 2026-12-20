function run(mod, testCase) {
  testCase("classifyTemp(0)", () => mod.classifyTemp(0), "freezing");
  testCase("classifyTemp(-3)", () => mod.classifyTemp(-3), "freezing");
  testCase("classifyTemp(20)", () => mod.classifyTemp(20), "mild");
  testCase("classifyTemp(25)", () => mod.classifyTemp(25), "hot");
}
