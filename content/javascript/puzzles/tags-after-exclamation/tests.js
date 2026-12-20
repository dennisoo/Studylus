function run(mod, testCase) {
  testCase("markedWords(\"!!Go !STOP !!!Go\")", () => mod.markedWords("!!Go !STOP !!!Go"), ["go", "go"]);
  testCase("markedWords(\"!! go !!xYz!!\")", () => mod.markedWords("!! go !!xYz!!"), ["xyz"]);
  testCase("markedWords(\"\")", () => mod.markedWords(""), []);
  testCase("markedWords(\"!!\")", () => mod.markedWords("!!"), []);
  testCase("markedWords(\"!!Cat!!Cat\")", () => mod.markedWords("!!Cat!!Cat"), ["cat", "cat"]);
  testCase("markedWords(\"!one !!Two\")", () => mod.markedWords("!one !!Two"), ["two"]);
  testCase("markedWords(\"a!!b!c !!!Z\")", () => mod.markedWords("a!!b!c !!!Z"), ["b", "z"]);
}
