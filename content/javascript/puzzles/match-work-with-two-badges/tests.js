function run(mod, testCase) {
  testCase("assignBadges([[\"b\", 3], [\"a\", 5], [\"a\", 3]], [[\"a\", \"b\", 3], [\"a\", \"b\", 4], [\"a\", \"b\", 2]])", () => mod.assignBadges([["b", 3], ["a", 5], ["a", 3]], [["a", "b", 3], ["a", "b", 4], ["a", "b", 2]]), [1, -1, 2]);
  testCase("assignBadges([[\"b\", 2]], [[\"a\", \"b\", 2]])", () => mod.assignBadges([["b", 2]], [["a", "b", 2]]), [0]);
  testCase("assignBadges([], [[\"x\", \"y\", 0]])", () => mod.assignBadges([], [["x", "y", 0]]), [-1]);
  testCase("assignBadges([[\"a\", 1], [\"a\", 9]], [[\"a\", \"a\", 2], [\"a\", \"a\", 0], [\"a\", \"b\", 0]])", () => mod.assignBadges([["a", 1], ["a", 9]], [["a", "a", 2], ["a", "a", 0], ["a", "b", 0]]), [1, 0, -1]);
  testCase("assignBadges([[\"b\", 5], [\"a\", 5]], [[\"a\", \"b\", 1], [\"a\", \"b\", 1]])", () => mod.assignBadges([["b", 5], ["a", 5]], [["a", "b", 1], ["a", "b", 1]]), [1, 0]);
  testCase("assignBadges([[\"a\", 7]], [])", () => mod.assignBadges([["a", 7]], []), []);
}
