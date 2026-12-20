function run(mod, testCase) {
  testCase("foldNotes(\"ant|sea|ape|be|by\")", () => mod.foldNotes("ant|sea|ape|be|by"), "antseaape|be|by");
  testCase("foldNotes(\"|a||be||bi\")", () => mod.foldNotes("|a||be||bi"), "|a||bebi");
  testCase("foldNotes(\"\")", () => mod.foldNotes(""), "");
  testCase("foldNotes(\"||\")", () => mod.foldNotes("||"), "||");
  testCase("foldNotes(\"a||a\")", () => mod.foldNotes("a||a"), "aa");
  testCase("foldNotes(\"a|b\")", () => mod.foldNotes("a|b"), "a|b");
  testCase("foldNotes(\"a|b|a|x|z|x\")", () => mod.foldNotes("a|b|a|x|z|x"), "aba|xzx");
  testCase("foldNotes(\"a|b|c|a||a\")", () => mod.foldNotes("a|b|c|a||a"), "a|b|c|aa");
}
