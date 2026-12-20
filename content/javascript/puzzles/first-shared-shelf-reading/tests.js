function run(mod, testCase) {
  testCase("firstShelfPair([3, 3, 0, 2, 0, 9, 7, 7])", () => mod.firstShelfPair([3, 3, 0, 2, 0, 9, 7, 7]), 1);
  testCase("firstShelfPair([4, 4, 0])", () => mod.firstShelfPair([4, 4, 0]), 0);
  testCase("firstShelfPair([])", () => mod.firstShelfPair([]), -1);
  testCase("firstShelfPair([0, 0, 0])", () => mod.firstShelfPair([0, 0, 0]), -1);
  testCase("firstShelfPair([0, 0, 0, 0])", () => mod.firstShelfPair([0, 0, 0, 0]), 0);
  testCase("firstShelfPair([0, 5, 5])", () => mod.firstShelfPair([0, 5, 5]), 1);
  testCase("firstShelfPair([4, 4, 0, 0, 9])", () => mod.firstShelfPair([4, 4, 0, 0, 9]), -1);
}
