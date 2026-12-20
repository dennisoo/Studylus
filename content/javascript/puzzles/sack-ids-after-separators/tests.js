function run(mod, testCase) {
  testCase("sackIDs([5, -1, 5, 7, -2, 5, 7, -3, 8])", () => mod.sackIDs([5, -1, 5, 7, -2, 5, 7, -3, 8]), [5, 7, 8]);
  testCase("sackIDs([-1, 7, -2, 7, -3])", () => mod.sackIDs([-1, 7, -2, 7, -3]), [7]);
  testCase("sackIDs([])", () => mod.sackIDs([]), []);
  testCase("sackIDs([0, 1, 2])", () => mod.sackIDs([0, 1, 2]), []);
  testCase("sackIDs([-1, 0, -2, 0, 1])", () => mod.sackIDs([-1, 0, -2, 0, 1]), [0, 1]);
  testCase("sackIDs([-2, -1, 8, 7, -4, 7])", () => mod.sackIDs([-2, -1, 8, 7, -4, 7]), [8, 7]);
  testCase("sackIDs([-1, -2])", () => mod.sackIDs([-1, -2]), []);
}
