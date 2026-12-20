function run(mod, testCase) {
  testCase("cutCost(\"it-em-s\", 3)", () => mod.cutCost("it-em-s", 3), 1);
  testCase("cutCost(\"\", 4)", () => mod.cutCost("", 4), 0);
  testCase("cutCost(\"a-a\", 1)", () => mod.cutCost("a-a", 1), 1);
  testCase("cutCost(\"a-b-a\", 1)", () => mod.cutCost("a-b-a", 1), 0);
  testCase("cutCost(\"abc\", 2)", () => mod.cutCost("abc", 2), 1);
  testCase("cutCost(\"a-a-a-a\", 2)", () => mod.cutCost("a-a-a-a", 2), 2);
  testCase("cutCost(\"ab-ba-ab-ba\", 4)", () => mod.cutCost("ab-ba-ab-ba", 4), 8);
  testCase("cutCost(\"a-ab-b\", 2)", () => mod.cutCost("a-ab-b", 2), 2);
}
