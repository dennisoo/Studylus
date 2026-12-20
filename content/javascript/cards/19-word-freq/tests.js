function run(mod, testCase) {
  testCase("wordFreq('Go go stop')", () => mod.wordFreq("Go go stop"), { go: 2, stop: 1 });
  testCase("wordFreq('   ')", () => mod.wordFreq("   "), {});
  testCase("wordFreq('one  two one')", () => mod.wordFreq("one  two one"), { one: 2, two: 1 });
}
