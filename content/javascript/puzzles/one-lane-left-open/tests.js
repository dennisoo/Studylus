function run(mod, testCase) {
  testCase("newLane([\"##.\", \".##\", \"..#\"])", () => mod.newLane(["##.", ".##", "..#"]), [1, 2]);
  testCase("newLane([\"###\", \"###\"])", () => mod.newLane(["###", "###"]), []);
  testCase("newLane([])", () => mod.newLane([]), []);
  testCase("newLane([\"#.\"])", () => mod.newLane(["#."]), []);
  testCase("newLane([\".#.\", \"##.\", \"..#\"])", () => mod.newLane([".#.", "##.", "..#"]), [1, 0]);
  testCase("newLane([\"#...\", \"..#.\", \"###.\"])", () => mod.newLane(["#...", "..#.", "###."]), [2, 1]);
  testCase("newLane([\"#..\", \"...\", \"#.#\"])", () => mod.newLane(["#..", "...", "#.#"]), [2, 2]);
}
