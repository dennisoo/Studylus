function run(mod, testCase) {
  testCase("lastChanges([\"abc\", \"axz\", \"axx\"], [1, 2, 1, 2])", () => mod.lastChanges(["abc", "axz", "axx"], [1, 2, 1, 2]), [1, -1]);
  testCase("lastChanges([\"aa\", \"bb\"], [0, 0, 1, 1])", () => mod.lastChanges(["aa", "bb"], [0, 0, 1, 1]), [-1]);
  testCase("lastChanges([], [0, 0, 0, 0])", () => mod.lastChanges([], [0, 0, 0, 0]), []);
  testCase("lastChanges([\"abc\", \"axz\", \"byy\"], [1, 5, 1, 7])", () => mod.lastChanges(["abc", "axz", "byy"], [1, 5, 1, 7]), [2, 2]);
  testCase("lastChanges([\"abc\", \"axc\", \"azd\"], [0, 1, 0, 1])", () => mod.lastChanges(["abc", "axc", "azd"], [0, 1, 0, 1]), [-1, 2]);
  testCase("lastChanges([\"\", \"\"], [0, 0, 4, 4])", () => mod.lastChanges(["", ""], [0, 0, 4, 4]), [-1]);
  testCase("lastChanges([\"a\", \"b\", \"a\"], [1, 0, 1, 0])", () => mod.lastChanges(["a", "b", "a"], [1, 0, 1, 0]), [-1, -1]);
}
