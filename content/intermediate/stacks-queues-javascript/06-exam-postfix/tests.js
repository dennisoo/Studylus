function run(mod, testCase) {
  testCase('evaluatePostfix([3, 4, "+", 2, "*"])', () => mod.evaluatePostfix([3, 4, "+", 2, "*"]), 14);
  testCase('evaluatePostfix([2, 8, "-"])', () => mod.evaluatePostfix([2, 8, "-"]), -6);
  testCase('evaluatePostfix([7])', () => mod.evaluatePostfix([7]), 7);
  testCase('evaluatePostfix([10, 2, 3, "+", "-"])', () => mod.evaluatePostfix([10, 2, 3, "+", "-"]), 5);
  testCase('evaluatePostfix([2, 3, 4, "*", "+"])', () => mod.evaluatePostfix([2, 3, 4, "*", "+"]), 14);
}
