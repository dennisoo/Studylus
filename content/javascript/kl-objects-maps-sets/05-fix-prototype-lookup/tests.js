function run(mod, testCase) {
  testCase("countWords(['toString', 'hi', 'toString'])", () => mod.countWords(["toString", "hi", "toString"]), { toString: 2, hi: 1 });
  testCase("countWords([])", () => mod.countWords([]), {});
  testCase("countWords(['constructor'])", () => mod.countWords(["constructor"]), { constructor: 1 });
}
