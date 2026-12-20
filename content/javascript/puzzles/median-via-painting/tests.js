function run(mod, testCase) {
  testCase("pairedPanes([[9,9,1,1]], 1, 2)", () => mod.pairedPanes([[9,9,1,1]], 1, 2), 1);
  testCase("pairedPanes([], 1, 1)", () => mod.pairedPanes([], 1, 1), null);
  testCase("pairedPanes([[9,8,7]], 1, 2)", () => mod.pairedPanes([[9,8,7]], 1, 2), null);
  testCase("pairedPanes([[0,0],[8,9]], 1, 1)", () => mod.pairedPanes([[0,0],[8,9]], 1, 1), 8);
  testCase("pairedPanes([[9,8]], 2, 1)", () => mod.pairedPanes([[9,8]], 2, 1), null);
  testCase("pairedPanes([[8,1,9,7],[6,2,7,9]], 2, 1)", () => mod.pairedPanes([[8,1,9,7],[6,2,7,9]], 2, 1), 7);
  testCase("pairedPanes([[0,9,2,9,8],[9,0,9,0,8]], 2, 2)", () => mod.pairedPanes([[0,9,2,9,8],[9,0,9,0,8]], 2, 2), 2);
  testCase("pairedPanes([[5,5,0,5,5,5]], 1, 2)", () => mod.pairedPanes([[5,5,0,5,5,5]], 1, 2), 0);
  testCase("pairedPanes([[0,9,1,8,7,9],[7,7,2,8,0,1],[9,8,7,2,6,6]], 3, 1)", () => mod.pairedPanes([[0,9,1,8,7,9],[7,7,2,8,0,1],[9,8,7,2,6,6]], 3, 1), 7);
}
