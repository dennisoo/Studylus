function run(mod, testCase) {
  testCase("isAnagram('Listen', 'Silent')", () => mod.isAnagram("Listen", "Silent"), true);
  testCase("isAnagram('aab', 'abb')", () => mod.isAnagram("aab", "abb"), false);
  testCase("isAnagram('ab', 'abc')", () => mod.isAnagram("ab", "abc"), false);
}
