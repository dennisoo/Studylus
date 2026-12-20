function run(mod, testCase) {
  testCase("crateRoute([\"SC.E\", \"....\"], 1)", () => mod.crateRoute(["SC.E", "...."], 1), [3, 0, 1, 1, 1]);
  testCase("crateRoute([\"SCE\"], 3)", () => mod.crateRoute(["SCE"], 3), []);
  testCase("crateRoute([\"SE\", \"C.\"], 1)", () => mod.crateRoute(["SE", "C."], 1), [1, 1, 0, 1, 1]);
  testCase("crateRoute([\"S.CE\", \"....\"], 0)", () => mod.crateRoute(["S.CE", "...."], 0), []);
  testCase("crateRoute([\"S#E\", \"C..\"], 2)", () => mod.crateRoute(["S#E", "C.."], 2), []);
  testCase("crateRoute([\"S.C.\", \"...E\", \"...C\"], 1)", () => mod.crateRoute(["S.C.", "...E", "...C"], 1), [4, 0, 2, 0, 1]);
}
