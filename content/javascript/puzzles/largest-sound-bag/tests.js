function run(mod, testCase) {
  testCase("voiceHeight(\"aaababbb\")", () => mod.voiceHeight("aaababbb"), 2);
  testCase("voiceHeight(\"\")", () => mod.voiceHeight(""), -1);
  testCase("voiceHeight(\"a\")", () => mod.voiceHeight("a"), 0);
  testCase("voiceHeight(\"bb\")", () => mod.voiceHeight("bb"), 0);
  testCase("voiceHeight(\"abbbbaaa\")", () => mod.voiceHeight("abbbbaaa"), 2);
  testCase("voiceHeight(\"aaa\")", () => mod.voiceHeight("aaa"), 1);
  testCase("voiceHeight(\"abbb\")", () => mod.voiceHeight("abbb"), 1);
  testCase("voiceHeight(\"aba\")", () => mod.voiceHeight("aba"), -1);
  testCase("voiceHeight(\"aaaaaaa\")", () => mod.voiceHeight("aaaaaaa"), 2);
}
