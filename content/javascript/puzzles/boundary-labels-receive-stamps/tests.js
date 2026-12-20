function run(mod, testCase) {
  testCase("stampPairs([\"a\", \"b\", \"b\", \"a\"])", () => mod.stampPairs(["a", "b", "b", "a"]), []);
  testCase("stampPairs([\"b\", \"b\", \"a\", \"c\", \"c\", \"d\"])", () => mod.stampPairs(["b", "b", "a", "c", "c", "d"]), [0, 1, 3, 4]);
  testCase("stampPairs([])", () => mod.stampPairs([]), []);
  testCase("stampPairs([\"x\", \"x\"])", () => mod.stampPairs(["x", "x"]), [0, 1]);
  testCase("stampPairs([\"a\", \"a\", \"a\"])", () => mod.stampPairs(["a", "a", "a"]), []);
  testCase("stampPairs([\"a\", \"a\", \"b\", \"b\"])", () => mod.stampPairs(["a", "a", "b", "b"]), [0, 1, 2, 3]);
  testCase("stampPairs([\"x\", \"a\", \"a\", \"z\"])", () => mod.stampPairs(["x", "a", "a", "z"]), [1, 2]);
}
