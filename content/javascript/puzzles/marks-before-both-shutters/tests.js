function run(mod, testCase) {
  testCase("sharedOpens(15, [4, 3, 2], [6, 0, 3])", () => mod.sharedOpens(15, [4, 3, 2], [6, 0, 3]), 3);
  testCase("sharedOpens(4, [2, 0, 1], [2, 0, 1])", () => mod.sharedOpens(4, [2, 0, 1], [2, 0, 1]), 0);
  testCase("sharedOpens(1, [4, 0, 2], [4, 3, 2])", () => mod.sharedOpens(1, [4, 0, 2], [4, 3, 2]), 1);
  testCase("sharedOpens(6, [4, 1, 0], [3, 2, 3])", () => mod.sharedOpens(6, [4, 1, 0], [3, 2, 3]), 0);
  testCase("sharedOpens(1000, [1, 0, 1], [5, 4, 2])", () => mod.sharedOpens(1000, [1, 0, 1], [5, 4, 2]), 200);
  testCase("sharedOpens(10, [3, 0, 1], [4, 2, 3])", () => mod.sharedOpens(10, [3, 0, 1], [4, 2, 3]), 2);
  testCase("sharedOpens(25, [2, 1, 2], [3, 2, 3])", () => mod.sharedOpens(25, [2, 1, 2], [3, 2, 3]), 0);
  testCase("sharedOpens(0, [1, 0, 1], [2, 0, 1])", () => mod.sharedOpens(0, [1, 0, 1], [2, 0, 1]), 0);
  testCase("sharedOpens(18, [4, 3, 2], [6, 5, 2])", () => mod.sharedOpens(18, [4, 3, 2], [6, 5, 2]), 0);
}
