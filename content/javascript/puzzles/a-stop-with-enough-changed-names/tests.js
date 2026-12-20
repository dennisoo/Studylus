function run(mod, testCase) {
  testCase("nameBoundary(\"xacb\", \"ybac\", 1)", () => mod.nameBoundary("xacb", "ybac", 1), 1);
  testCase("nameBoundary(\"abc\", \"abc\", 0)", () => mod.nameBoundary("abc", "abc", 0), 2);
  testCase("nameBoundary(\"\", \"\", 0)", () => mod.nameBoundary("", "", 0), 0);
  testCase("nameBoundary(\"ab\", \"ba\", 0)", () => mod.nameBoundary("ab", "ba", 0), 0);
  testCase("nameBoundary(\"abc\", \"abc\", 2)", () => mod.nameBoundary("abc", "abc", 2), -1);
  testCase("nameBoundary(\"abc\", \"def\", 3)", () => mod.nameBoundary("abc", "def", 3), 3);
}
