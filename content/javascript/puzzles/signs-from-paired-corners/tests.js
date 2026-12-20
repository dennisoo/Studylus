function run(mod, testCase) {
  testCase("pairedCorners([[1, 2], [2, 0]])", () => mod.pairedCorners([[1, 2], [2, 0]]), 5);
  testCase("pairedCorners([[1, 1], [1, 3]])", () => mod.pairedCorners([[1, 1], [1, 3]]), 0);
  testCase("pairedCorners([])", () => mod.pairedCorners([]), 0);
  testCase("pairedCorners([[0, 1], [1, -1]])", () => mod.pairedCorners([[0, 1], [1, -1]]), 1);
  testCase("pairedCorners([[0, 1, 1], [1, 1, 1]])", () => mod.pairedCorners([[0, 1, 1], [1, 1, 1]]), 8);
  testCase("pairedCorners([[1, 2], [4, 2]])", () => mod.pairedCorners([[1, 2], [4, 2]]), 0);
  testCase("pairedCorners([[0, 0], [0, -1]])", () => mod.pairedCorners([[0, 0], [0, -1]]), -1);
}
