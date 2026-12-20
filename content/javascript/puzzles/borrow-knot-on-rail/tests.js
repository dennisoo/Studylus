function run(mod, testCase) {
  testCase("missingRail([\"R?\"])", () => mod.missingRail(["R?"]), "L");
  testCase("missingRail([])", () => mod.missingRail([]), "");
  testCase("missingRail([\"..\"])", () => mod.missingRail([".."]), "");
  testCase("missingRail([\"?\"])", () => mod.missingRail(["?"]), "");
  testCase("missingRail([\"D\",\"?\"])", () => mod.missingRail(["D","?"]), "U");
  testCase("missingRail([\"?L\"])", () => mod.missingRail(["?L"]), "R");
  testCase("missingRail([\"R?L\"])", () => mod.missingRail(["R?L"]), "");
  testCase("missingRail([\"LR?\"])", () => mod.missingRail(["LR?"]), "");
  testCase("missingRail([\".\",\"?\",\"U\"])", () => mod.missingRail([".","?","U"]), "D");
}
