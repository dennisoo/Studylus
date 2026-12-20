function run(mod, testCase) {
  testCase("fenceOutline([\"##\",\"#.\"])", () => mod.fenceOutline(["##","#."]), [8,1]);
  testCase("fenceOutline([])", () => mod.fenceOutline([]), [0,0]);
  testCase("fenceOutline([\"..\"])", () => mod.fenceOutline([".."]), [0,0]);
  testCase("fenceOutline([\"#\"])", () => mod.fenceOutline(["#"]), [4,0]);
  testCase("fenceOutline([\"#.\",\".#\"])", () => mod.fenceOutline(["#.",".#"]), [8,0]);
  testCase("fenceOutline([\"###\",\"#.#\",\"###\"])", () => mod.fenceOutline(["###","#.#","###"]), [16,4]);
  testCase("fenceOutline([\"###\",\"###\"])", () => mod.fenceOutline(["###","###"]), [10,0]);
}
