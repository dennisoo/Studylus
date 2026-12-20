function run(mod, testCase) {
  testCase("blankEnds([\".x\", \"x.\", \".\", \"\", \"x\"])", () => mod.blankEnds([".x", "x.", ".", "", "x"]), ["L", "R", "-", "-", "-"]);
  testCase("blankEnds([\"..\", \"xx\"])", () => mod.blankEnds(["..", "xx"]), ["-", "-"]);
  testCase("blankEnds([])", () => mod.blankEnds([]), []);
  testCase("blankEnds([\".cat\", \"wind.\", \"..\", \"p\", \"\"])", () => mod.blankEnds([".cat", "wind.", "..", "p", ""]), ["L", "R", "-", "-", "-"]);
  testCase("blankEnds([\"..x..\", \"xxx\", \"..x\", \"x..\"])", () => mod.blankEnds(["..x..", "xxx", "..x", "x.."]), ["-", "-", "L", "R"]);
  testCase("blankEnds([\".\", \"a\"])", () => mod.blankEnds([".", "a"]), ["-", "-"]);
}
