function run(mod, testCase) {
  testCase("steadyStrip(\"--010\", \"010--\")", () => mod.steadyStrip("--010", "010--"), 5);
  testCase("steadyStrip(\"\", \"\")", () => mod.steadyStrip("", ""), 0);
  testCase("steadyStrip(\"-----\", \"-----\")", () => mod.steadyStrip("-----", "-----"), 0);
  testCase("steadyStrip(\"01010\", \"-----\")", () => mod.steadyStrip("01010", "-----"), 5);
  testCase("steadyStrip(\"0-0\", \"-1-\")", () => mod.steadyStrip("0-0", "-1-"), 2);
  testCase("steadyStrip(\"0-0-01-\", \"-101-10\")", () => mod.steadyStrip("0-0-01-", "-101-10"), 5);
  testCase("steadyStrip(\"--010\", \"0----\")", () => mod.steadyStrip("--010", "0----"), 3);
  testCase("steadyStrip(\"101\", \"101\")", () => mod.steadyStrip("101", "101"), 0);
  testCase("steadyStrip(\"01-10\", \"-10--\")", () => mod.steadyStrip("01-10", "-10--"), 4);
}
