function run(mod, testCase) {
  testCase("protectedWords([\"stop\", \"st\", \"star\", \"xy\", \"x\"], [[0, 4, 1], [1, 4, 1], [0, 4, 4]])", () => mod.protectedWords(["stop", "st", "star", "xy", "x"], [[0, 4, 1], [1, 4, 1], [0, 4, 4]]), [0, 0, 0]);
  testCase("protectedWords([\"start\", \"st\", \"bird\", \"b\", \"bench\"], [[0, 4, 1], [0, 2, 2], [1, 4, 2]])", () => mod.protectedWords(["start", "st", "bird", "b", "bench"], [[0, 4, 1], [0, 2, 2], [1, 4, 2]]), [1, 1, 0]);
  testCase("protectedWords([], [])", () => mod.protectedWords([], []), []);
  testCase("protectedWords([\"a\", \"ab\", \"b\"], [[0, 2, 1], [1, 1, 1]])", () => mod.protectedWords(["a", "ab", "b"], [[0, 2, 1], [1, 1, 1]]), [0, 0]);
  testCase("protectedWords([\"a\", \"a\", \"b\"], [[0, 2, 1], [0, 1, 1], [1, 2, 1], [0, 2, 2]])", () => mod.protectedWords(["a", "a", "b"], [[0, 2, 1], [0, 1, 1], [1, 2, 1], [0, 2, 2]]), [1, 0, 0, 0]);
  testCase("protectedWords([\"aaaa\", \"aaa\", \"aab\", \"a\", \"x\"], [[0, 4, 1], [0, 4, 2], [0, 2, 3]])", () => mod.protectedWords(["aaaa", "aaa", "aab", "a", "x"], [[0, 4, 1], [0, 4, 2], [0, 2, 3]]), [2, 1, 1]);
  testCase("protectedWords([\"abc\", \"a\", \"ax\"], [[0, 2, 1]])", () => mod.protectedWords(["abc", "a", "ax"], [[0, 2, 1]]), [0]);
}
