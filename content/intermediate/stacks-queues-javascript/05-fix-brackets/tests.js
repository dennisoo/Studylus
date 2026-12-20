function run(mod, testCase) {
  testCase('isBalanced("(a[b])")', () => mod.isBalanced("(a[b])"), true);
  testCase('isBalanced("((")', () => mod.isBalanced("(("), false);
  testCase('isBalanced("([)]")', () => mod.isBalanced("([)]"), false);
  testCase('isBalanced(")(")', () => mod.isBalanced(")("), false);
  testCase('isBalanced("")', () => mod.isBalanced(""), true);
  testCase('isBalanced("[]()")', () => mod.isBalanced("[]()"), true);
  testCase('isBalanced("a)")', () => mod.isBalanced("a)"), false);
}
