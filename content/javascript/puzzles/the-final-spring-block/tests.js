function run(mod, testCase) {
  testCase("springBlock([\".#.\", \"#.#\", \".#.\"])", () => mod.springBlock([".#.", "#.#", ".#."]), [1, 1, -4]);
  testCase("springBlock([\"...\", \"...\", \"...\"])", () => mod.springBlock(["...", "...", "..."]), [1, 1, 4]);
  testCase("springBlock([])", () => mod.springBlock([]), []);
  testCase("springBlock([\"...\", \".#.\", \"...\"])", () => mod.springBlock(["...", ".#.", "..."]), []);
  testCase("springBlock([\"....\", \"....\", \"....\"])", () => mod.springBlock(["....", "....", "...."]), [1, 1, 4]);
  testCase("springBlock([\"....\", \"....\", \"..#.\"])", () => mod.springBlock(["....", "....", "..#."]), [1, 2, 2]);
  testCase("springBlock([\".#.\", \"...\", \"...\"])", () => mod.springBlock([".#.", "...", "..."]), [1, 1, 2]);
}
