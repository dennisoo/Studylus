function run(mod, testCase) {
  testCase("tileMate([[3,4],[5,6]], 0, 1, \"both\")", () => mod.tileMate([[3,4],[5,6]], 0, 1, "both"), [5]);
  testCase("tileMate([], 0, 0, \"row\")", () => mod.tileMate([], 0, 0, "row"), []);
  testCase("tileMate([[]], 0, 0, \"both\")", () => mod.tileMate([[]], 0, 0, "both"), []);
  testCase("tileMate([[1,2,3]], 0, 2, \"col\")", () => mod.tileMate([[1,2,3]], 0, 2, "col"), []);
  testCase("tileMate([[1,1]], 0, 1, \"col\")", () => mod.tileMate([[1,1]], 0, 1, "col"), [1]);
  testCase("tileMate([[8],[7]], 1, 0, \"row\")", () => mod.tileMate([[8],[7]], 1, 0, "row"), [8]);
  testCase("tileMate([[0]], -1, 0, \"row\")", () => mod.tileMate([[0]], -1, 0, "row"), []);
  testCase("tileMate([[7]], 1, 0, \"row\")", () => mod.tileMate([[7]], 1, 0, "row"), []);
  testCase("tileMate([[1,2,3],[4,5,6]], 1, 2, \"row\")", () => mod.tileMate([[1,2,3],[4,5,6]], 1, 2, "row"), [3]);
}
