function run(mod, testCase) {
  testCase("dotEdges(\"..hi.\")", () => mod.dotEdges("..hi."), [2, 1]);
  testCase("dotEdges(\"...\")", () => mod.dotEdges("..."), [3, 0]);
  testCase("dotEdges(\"\")", () => mod.dotEdges(""), [0, 0]);
  testCase("dotEdges(\".a\")", () => mod.dotEdges(".a"), [1, 0]);
  testCase("dotEdges(\"abc\")", () => mod.dotEdges("abc"), [0, 0]);
  testCase("dotEdges(\"b.a.y..\")", () => mod.dotEdges("b.a.y.."), [0, 2]);
  testCase("dotEdges(\".\")", () => mod.dotEdges("."), [1, 0]);
}
