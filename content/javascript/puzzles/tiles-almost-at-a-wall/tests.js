function run(mod, testCase) {
  testCase("nearWallTiles([\".....\", \"..#..\", \".....\", \".....\", \".....\"])", () => mod.nearWallTiles([".....", "..#..", ".....", ".....", "....."]), 1);
  testCase("nearWallTiles([\".....\", \".#...\", \".....\", \".....\", \".....\"])", () => mod.nearWallTiles([".....", ".#...", ".....", ".....", "....."]), 0);
  testCase("nearWallTiles([])", () => mod.nearWallTiles([]), 0);
  testCase("nearWallTiles([\"###\", \"###\", \"###\"])", () => mod.nearWallTiles(["###", "###", "###"]), 0);
  testCase("nearWallTiles([\"#####\", \"#####\", \"#####\", \"#####\"])", () => mod.nearWallTiles(["#####", "#####", "#####", "#####"]), 2);
  testCase("nearWallTiles([\"#####\", \"#####\", \"#####\", \"#####\", \"#####\"])", () => mod.nearWallTiles(["#####", "#####", "#####", "#####", "#####"]), 4);
  testCase("nearWallTiles([\"##\", \"##\", \"##\", \"##\", \"##\"])", () => mod.nearWallTiles(["##", "##", "##", "##", "##"]), 0);
}
