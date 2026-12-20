function run(mod, testCase) {
  testCase("lastRecords([\"a\", \"b\", \"b\", \"a\", \"c\", \"a\"])", () => mod.lastRecords(["a", "b", "b", "a", "c", "a"]), [["a", 5], ["b", 2], ["c", -1]]);
  testCase("lastRecords([\"k\", \"m\", \"k\", \"m\", \"m\"])", () => mod.lastRecords(["k", "m", "k", "m", "m"]), [["k", 2], ["m", 4]]);
  testCase("lastRecords([])", () => mod.lastRecords([]), []);
  testCase("lastRecords([\"x\"])", () => mod.lastRecords(["x"]), [["x", 0]]);
  testCase("lastRecords([\"a\", \"b\", \"a\", \"b\"])", () => mod.lastRecords(["a", "b", "a", "b"]), [["a", 2], ["b", -1]]);
  testCase("lastRecords([\"a\", \"b\", \"c\", \"c\", \"b\", \"b\"])", () => mod.lastRecords(["a", "b", "c", "c", "b", "b"]), [["a", 0], ["b", 5], ["c", 3]]);
  testCase("lastRecords([\"aa\", \"a\", \"a\", \"aa\", \"aa\"])", () => mod.lastRecords(["aa", "a", "a", "aa", "aa"]), [["aa", 4], ["a", 2]]);
}
