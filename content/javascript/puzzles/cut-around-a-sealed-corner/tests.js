function run(mod, testCase) {
  testCase("sealedCut([\"##\", \"##\"], 2)", () => mod.sealedCut(["##", "##"], 2), [1, 0, 0, 1]);
  testCase("sealedCut([\".#.\", \"###\", \"...\"], 2)", () => mod.sealedCut([".#.", "###", "..."], 2), []);
  testCase("sealedCut([], 2)", () => mod.sealedCut([], 2), []);
  testCase("sealedCut([\"##\", \"#.\"], 2)", () => mod.sealedCut(["##", "#."], 2), [0, 0, 0, 1]);
  testCase("sealedCut([\"###\", \"###\", \"###\"], 3)", () => mod.sealedCut(["###", "###", "###"], 3), [4, 0, 0, 1]);
  testCase("sealedCut([\"##.\", \"#..\", \"..#\"], 2)", () => mod.sealedCut(["##.", "#..", "..#"], 2), [1, 0, 0, 1]);
  testCase("sealedCut([\".###\", \".###\"], 2)", () => mod.sealedCut([".###", ".###"], 2), [3, 0, 1, 1]);
}
