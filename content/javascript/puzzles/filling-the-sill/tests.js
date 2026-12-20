function run(mod, testCase) {
  testCase("sillFill([\"a.a\", \"...\", \"...\"])", () => mod.sillFill(["a.a", "...", "..."]), ["a.a", ".a.", "..."]);
  testCase("sillFill([\"b.a\", \"...\", \"a.b\"])", () => mod.sillFill(["b.a", "...", "a.b"]), ["b.a", ".a.", "a.b"]);
  testCase("sillFill([])", () => mod.sillFill([]), []);
  testCase("sillFill([\"a.a\", \".a.\", \"...\"])", () => mod.sillFill(["a.a", ".a.", "..."]), ["a.a", ".a.", "..."]);
  testCase("sillFill([\"aaa\", \"...\", \"...\"])", () => mod.sillFill(["aaa", "...", "..."]), ["aaa", "...", "..."]);
  testCase("sillFill([\"a..\", \"a..\", \"a..\"])", () => mod.sillFill(["a..", "a..", "a.."]), ["a..", "a..", "a.."]);
  testCase("sillFill([\"a...\", \"...a\", \"a...\", \"....\"])", () => mod.sillFill(["a...", "...a", "a...", "...."]), ["a...", ".a.a", "a...", "...."]);
  testCase("sillFill([\".a.a\", \"a...\", \"....\", \"....\"])", () => mod.sillFill([".a.a", "a...", "....", "...."]), [".a.a", "a.a.", "....", "...."]);
}
