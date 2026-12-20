function run(mod, testCase) {
  testCase("distinctTags([\"a\", \"an\", \"ant\", \"a\"])", () => mod.distinctTags(["a", "an", "ant", "a"]), [null, "n", "t", null]);
  testCase("distinctTags([\"seal\", \"seat\", \"seal\", \"sun\"])", () => mod.distinctTags(["seal", "seat", "seal", "sun"]), ["l", "t", "l", "n"]);
  testCase("distinctTags([])", () => mod.distinctTags([]), []);
  testCase("distinctTags([\"ax\", \"by\"])", () => mod.distinctTags(["ax", "by"]), ["a", "b"]);
  testCase("distinctTags([\"ab\", \"xa\"])", () => mod.distinctTags(["ab", "xa"]), ["b", "x"]);
  testCase("distinctTags([\"ala\", \"ala\"])", () => mod.distinctTags(["ala", "ala"]), ["a", "a"]);
  testCase("distinctTags([\"ab\", \"ba\"])", () => mod.distinctTags(["ab", "ba"]), ["ab", "ba"]);
}
