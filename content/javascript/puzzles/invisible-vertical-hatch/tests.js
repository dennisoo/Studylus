function run(mod, testCase) {
  testCase("hatchColumns([\"##\", \"..\", \"..\", \"#.\"])", () => mod.hatchColumns(["##", "..", "..", "#."]), [0]);
  testCase("hatchColumns([\"#\", \".\", \".\"])", () => mod.hatchColumns(["#", ".", "."]), [0]);
  testCase("hatchColumns([])", () => mod.hatchColumns([]), []);
  testCase("hatchColumns([\".\", \"#\", \".\", \".\"])", () => mod.hatchColumns([".", "#", ".", "."]), [0]);
  testCase("hatchColumns([\"#\", \".\", \".\", \".\"])", () => mod.hatchColumns(["#", ".", ".", "."]), []);
  testCase("hatchColumns([\"#\", \"#\", \".\", \".\"])", () => mod.hatchColumns(["#", "#", ".", "."]), []);
  testCase("hatchColumns([\"#.#\", \"...\", \"...\"])", () => mod.hatchColumns(["#.#", "...", "..."]), [0, 2]);
}
