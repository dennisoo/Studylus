function run(mod, testCase) {
  testCase("weekSwaps([\"a\", \"b\", \"a\"], [\"b\", \"a\", \"b\"])", () => mod.weekSwaps(["a", "b", "a"], ["b", "a", "b"]), [[0, 1], [1, 2]]);
  testCase("weekSwaps([\"a\", \"a\", \"b\"], [\"a\", \"a\", \"b\"])", () => mod.weekSwaps(["a", "a", "b"], ["a", "a", "b"]), []);
  testCase("weekSwaps([], [])", () => mod.weekSwaps([], []), []);
  testCase("weekSwaps([\"a\"], [\"a\"])", () => mod.weekSwaps(["a"], ["a"]), []);
  testCase("weekSwaps([\"a\", \"b\", \"c\", \"d\"], [\"b\", \"a\", \"d\", \"c\"])", () => mod.weekSwaps(["a", "b", "c", "d"], ["b", "a", "d", "c"]), [[0, 1], [2, 3]]);
  testCase("weekSwaps([\"aa\", \"a\"], [\"a\", \"aa\"])", () => mod.weekSwaps(["aa", "a"], ["a", "aa"]), [[0, 1]]);
  testCase("weekSwaps([\"a\", \"b\"], [\"b\", \"c\"])", () => mod.weekSwaps(["a", "b"], ["b", "c"]), []);
}
