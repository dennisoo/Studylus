function run(mod, testCase) {
  testCase("spareTag([\"a\", \"b\", \"a\", \"c\", \"b\"], \"a\", 2)", () => mod.spareTag(["a", "b", "a", "c", "b"], "a", 2), [0, 2]);
  testCase("spareTag([\"a\", \"b\", \"c\"], \"a\", 1)", () => mod.spareTag(["a", "b", "c"], "a", 1), []);
  testCase("spareTag([], \"x\", 0)", () => mod.spareTag([], "x", 0), []);
  testCase("spareTag([\"a\", \"b\", \"c\"], \"b\", 1)", () => mod.spareTag(["a", "b", "c"], "b", 1), []);
  testCase("spareTag([\"x\", \"x\", \"x\"], \"x\", 1)", () => mod.spareTag(["x", "x", "x"], "x", 1), [0, 1]);
  testCase("spareTag([\"a\", \"a\", \"b\", \"b\"], \"a\", 2)", () => mod.spareTag(["a", "a", "b", "b"], "a", 2), [2, 1]);
}
