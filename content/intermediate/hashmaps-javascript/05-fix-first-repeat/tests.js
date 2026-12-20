function run(mod, testCase) {
  testCase('firstRepeat(["a", "b", "a"])', () => mod.firstRepeat(["a", "b", "a"]), "a");
  testCase('firstRepeat(["a", "b", "c"])', () => mod.firstRepeat(["a", "b", "c"]), null);
  testCase("firstRepeat([])", () => mod.firstRepeat([]), null);
  testCase('firstRepeat(["b", "a", "a", "b"])', () => mod.firstRepeat(["b", "a", "a", "b"]), "a");
  testCase('firstRepeat(["1", 1, "1"])', () => mod.firstRepeat(["1", 1, "1"]), "1");
}
