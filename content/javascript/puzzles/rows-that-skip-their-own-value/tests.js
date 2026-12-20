function run(mod, testCase) {
  testCase("skipOwnRows([[\"a\", \"b\", 9], [\"b\", \"c\", 8], [\"c\", \"d\", 7]])", () => mod.skipOwnRows([["a", "b", 9], ["b", "c", 8], ["c", "d", 7]]), [0, 2]);
  testCase("skipOwnRows([[\"a\", \"b\", 2], [\"z\", \"x\", 5], [\"x\", \"a\", 5]])", () => mod.skipOwnRows([["a", "b", 2], ["z", "x", 5], ["x", "a", 5]]), [1, 0]);
  testCase("skipOwnRows([])", () => mod.skipOwnRows([]), []);
  testCase("skipOwnRows([[\"a\", \"a\", 2], [\"a\", \"b\", 3], [\"b\", \"a\", 4]])", () => mod.skipOwnRows([["a", "a", 2], ["a", "b", 3], ["b", "a", 4]]), [2]);
  testCase("skipOwnRows([[\"a\", \"a\", 0], [\"a\", \"a\", -1], [\"b\", \"b\", -1]])", () => mod.skipOwnRows([["a", "a", 0], ["a", "a", -1], ["b", "b", -1]]), [0, 2]);
  testCase("skipOwnRows([[\"a\", \"b\", 1], [\"b\", \"x\", 1], [\"b\", \"a\", 1], [\"a\", \"b\", 1]])", () => mod.skipOwnRows([["a", "b", 1], ["b", "x", 1], ["b", "a", 1], ["a", "b", 1]]), [0, 3]);
}
