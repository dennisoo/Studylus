function run(mod, testCase) {
  testCase("blindStrip([\".#..\", \"..#.\", \"....\"])", () => mod.blindStrip([".#..", "..#.", "...."]), []);
  testCase("blindStrip([\".#..\", \"..#.\"])", () => mod.blindStrip([".#..", "..#."]), [0, 3]);
  testCase("blindStrip([\"#.#\", \".#.\"])", () => mod.blindStrip(["#.#", ".#."]), [0, 1]);
  testCase("blindStrip([])", () => mod.blindStrip([]), []);
  testCase("blindStrip([\"#\", \"#\"])", () => mod.blindStrip(["#", "#"]), []);
  testCase("blindStrip([\"#..#\", \"..#.\"])", () => mod.blindStrip(["#..#", "..#."]), [0, 2]);
  testCase("blindStrip([\".#...#\", \"...#.#\"])", () => mod.blindStrip([".#...#", "...#.#"]), [0, 4]);
  testCase("blindStrip([\"...#...\"])", () => mod.blindStrip(["...#..."]), [0, 6]);
  testCase("blindStrip([\"#..#\", \"##..\"])", () => mod.blindStrip(["#..#", "##.."]), [1, 3]);
}
