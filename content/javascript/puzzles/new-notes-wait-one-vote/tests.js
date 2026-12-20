function run(mod, testCase) {
  testCase("noteLeader([[\"a\", 1], [\"b\", 1], [\"b\", 1], [\"a\", 1]])", () => mod.noteLeader([["a", 1], ["b", 1], ["b", 1], ["a", 1]]), ["a", "a", "b", "b"]);
  testCase("noteLeader([[\"a\", 2], [\"b\", 2], [\"c\", 3], [\"c\", -3]])", () => mod.noteLeader([["a", 2], ["b", 2], ["c", 3], ["c", -3]]), ["a", "a", "c", "a"]);
  testCase("noteLeader([])", () => mod.noteLeader([]), []);
  testCase("noteLeader([[\"a\", 3], [\"b\", 2], [\"a\", -1]])", () => mod.noteLeader([["a", 3], ["b", 2], ["a", -1]]), ["a", "a", "a"]);
  testCase("noteLeader([[\"a\", 1], [\"a\", -1], [\"b\", 2], [\"a\", 2]])", () => mod.noteLeader([["a", 1], ["a", -1], ["b", 2], ["a", 2]]), ["a", null, "b", "b"]);
  testCase("noteLeader([[\"b\", 4], [\"a\", 3], [\"b\", -2]])", () => mod.noteLeader([["b", 4], ["a", 3], ["b", -2]]), ["b", "b", "a"]);
}
