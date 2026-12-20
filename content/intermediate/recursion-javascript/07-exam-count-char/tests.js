function run(mod, testCase) {
  testCase('countChar("banana", "a")', () => mod.countChar("banana", "a"), 3);
  testCase('countChar("", "a")', () => mod.countChar("", "a"), 0);
  testCase('countChar("hello", "z")', () => mod.countChar("hello", "z"), 0);
  testCase('countChar("aaa", "a")', () => mod.countChar("aaa", "a"), 3);
}
