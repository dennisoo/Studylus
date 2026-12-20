function run(mod, testCase) {
  testCase("isPalindrome('Racecar')", () => mod.isPalindrome("Racecar"), true);
  testCase("isPalindrome('hello')", () => mod.isPalindrome("hello"), false);
  testCase("isPalindrome('')", () => mod.isPalindrome(""), true);
}
