function run(mod, testCase) {
  testCase("stencilStrip(\"10.\", \".10\", 1)", () => mod.stencilStrip("10.", ".10", 1), "000");
  testCase("stencilStrip(\"00\", \"00\", 1)", () => mod.stencilStrip("00", "00", 1), "01");
  testCase("stencilStrip(\"\", \"\", 0)", () => mod.stencilStrip("", "", 0), "");
  testCase("stencilStrip(\"11\", \"11\", 0)", () => mod.stencilStrip("11", "11", 0), "-");
  testCase("stencilStrip(\"000\", \"000\", 2)", () => mod.stencilStrip("000", "000", 2), "101");
  testCase("stencilStrip(\"0.\", \".1\", 1)", () => mod.stencilStrip("0.", ".1", 1), "10");
  testCase("stencilStrip(\"..\", \"01\", 1)", () => mod.stencilStrip("..", "01", 1), "-");
  testCase("stencilStrip(\"0\", \"1\", 0)", () => mod.stencilStrip("0", "1", 0), "-");
  testCase("stencilStrip(\"00\", \"00\", 2)", () => mod.stencilStrip("00", "00", 2), "-");
}
