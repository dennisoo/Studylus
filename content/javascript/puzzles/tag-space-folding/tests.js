function run(mod, testCase) {
  testCase("foldLabelSpaces(\"  \\\" a   b \\\"  \")", () => mod.foldLabelSpaces("  \" a   b \"  "), "  \" a b \"  ");
  testCase("foldLabelSpaces(\"\")", () => mod.foldLabelSpaces(""), "");
  testCase("foldLabelSpaces(\"a  b\")", () => mod.foldLabelSpaces("a  b"), "a  b");
  testCase("foldLabelSpaces(\"\\\"a   b\")", () => mod.foldLabelSpaces("\"a   b"), "\"a   b");
  testCase("foldLabelSpaces(\"\\\"a   b\\\"  \\\"c    d\")", () => mod.foldLabelSpaces("\"a   b\"  \"c    d"), "\"a b\"  \"c    d");
  testCase("foldLabelSpaces(\"\\\"\\\"  \\\"   \\\"\")", () => mod.foldLabelSpaces("\"\"  \"   \""), "\"\"  \" \"");
  testCase("foldLabelSpaces(\"\\\"a\\t  b\\\"\")", () => mod.foldLabelSpaces("\"a\t  b\""), "\"a\t b\"");
}
