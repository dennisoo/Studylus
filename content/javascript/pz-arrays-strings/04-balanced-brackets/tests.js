function run(mod, testCase) {
  testCase("isBalanced('{a:[1, (2)]}')", () => mod.isBalanced("{a:[1, (2)]}"), true);
  testCase("isBalanced('([)]')", () => mod.isBalanced("([)]"), false);
  testCase("isBalanced('((')", () => mod.isBalanced("(("), false);
  testCase("isBalanced(')')", () => mod.isBalanced(")"), false);
  testCase("isBalanced('')", () => mod.isBalanced(""), true);
}
