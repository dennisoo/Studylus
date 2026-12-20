function run(mod, testCase) {
  testCase("openMargin(\". a  .\")", () => mod.openMargin(". a  ."), [1, 0]);
  testCase("openMargin(\": a  .\")", () => mod.openMargin(": a  ."), [0, 2]);
  testCase("openMargin(\". a .\")", () => mod.openMargin(". a ."), [1, 1]);
  testCase("openMargin(\"..\")", () => mod.openMargin(".."), [0, 0]);
  testCase("openMargin(\".   .\")", () => mod.openMargin(".   ."), [0, 0]);
  testCase("openMargin(\".  a:\")", () => mod.openMargin(".  a:"), [2, 0]);
  testCase("openMargin(\".abc  .\")", () => mod.openMargin(".abc  ."), [0, 0]);
  testCase("openMargin(\".  ab .\")", () => mod.openMargin(".  ab ."), [0, 1]);
  testCase("openMargin(\": a :\")", () => mod.openMargin(": a :"), [0, 0]);
}
