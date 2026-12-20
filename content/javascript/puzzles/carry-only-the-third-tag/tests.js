function run(mod, testCase) {
  testCase("thirdTagPath([[1, 2], [3], [3], []], [\"a\", \"a\", \"b\", \"c\"], 0, 3, \"c\")", () => mod.thirdTagPath([[1, 2], [3], [3], []], ["a", "a", "b", "c"], 0, 3, "c"), [0, 2, 3]);
  testCase("thirdTagPath([[1], [2], []], [\"a\", \"b\", \"a\"], 0, 2, \"a\")", () => mod.thirdTagPath([[1], [2], []], ["a", "b", "a"], 0, 2, "a"), []);
  testCase("thirdTagPath([[1], []], [\"a\", \"b\"], 0, 1, \"b\")", () => mod.thirdTagPath([[1], []], ["a", "b"], 0, 1, "b"), []);
  testCase("thirdTagPath([[1, 2], [3], [3], [0]], [\"a\", \"b\", \"b\", \"c\"], 0, 3, \"c\")", () => mod.thirdTagPath([[1, 2], [3], [3], [0]], ["a", "b", "b", "c"], 0, 3, "c"), [0, 1, 3]);
  testCase("thirdTagPath([[1], [2, 3], [3], []], [\"a\", \"b\", \"d\", \"c\"], 0, 3, \"c\")", () => mod.thirdTagPath([[1], [2, 3], [3], []], ["a", "b", "d", "c"], 0, 3, "c"), [0, 1, 3]);
  testCase("thirdTagPath([[1], [2, 3], [3], []], [\"a\", \"b\", \"d\", \"c\"], 0, 3, \"d\")", () => mod.thirdTagPath([[1], [2, 3], [3], []], ["a", "b", "d", "c"], 0, 3, "d"), [0, 1, 2, 3]);
  testCase("thirdTagPath([[0]], [\"a\"], 0, 0, \"a\")", () => mod.thirdTagPath([[0]], ["a"], 0, 0, "a"), []);
}
