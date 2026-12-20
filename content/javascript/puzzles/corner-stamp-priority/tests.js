function run(mod, testCase) {
  testCase("cornerClaims([\"#.#\", \"...\", \"#.#\"])", () => mod.cornerClaims(["#.#", "...", "#.#"]), [2, 1, 1, 0]);
  testCase("cornerClaims([\"#.#\"])", () => mod.cornerClaims(["#.#"]), [1, 0, 0, 0]);
  testCase("cornerClaims([\"#\"])", () => mod.cornerClaims(["#"]), [0, 0, 0, 0]);
  testCase("cornerClaims([\"#.\", \"..\"])", () => mod.cornerClaims(["#.", ".."]), [2, 0, 0, 0]);
  testCase("cornerClaims([\"##\", \"..\"])", () => mod.cornerClaims(["##", ".."]), [1, 1, 0, 0]);
  testCase("cornerClaims([\"#\", \".\", \"#\"])", () => mod.cornerClaims(["#", ".", "#"]), [1, 0, 0, 0]);
  testCase("cornerClaims([\"..\", \".#\"])", () => mod.cornerClaims(["..", ".#"]), [0, 0, 2, 0]);
}
