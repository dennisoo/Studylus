function run(mod, testCase) {
  testCase("withdrawNote(3, [[0,1,1],[0,2,1],[1,2,1]])", () => mod.withdrawNote(3, [[0,1,1],[0,2,1],[1,2,1]]), 0);
  testCase("withdrawNote(3, [[0,1,1],[0,1,1]])", () => mod.withdrawNote(3, [[0,1,1],[0,1,1]]), 0);
  testCase("withdrawNote(2, [])", () => mod.withdrawNote(2, []), -1);
  testCase("withdrawNote(4, [[0,1,1]])", () => mod.withdrawNote(4, [[0,1,1]]), -1);
  testCase("withdrawNote(3, [[0,1,1],[0,1,2],[0,2,2]])", () => mod.withdrawNote(3, [[0,1,1],[0,1,2],[0,2,2]]), 1);
  testCase("withdrawNote(2, [[0,1,1]])", () => mod.withdrawNote(2, [[0,1,1]]), 0);
  testCase("withdrawNote(4, [[0,1,1],[0,2,2],[0,3,1],[1,2,1]])", () => mod.withdrawNote(4, [[0,1,1],[0,2,2],[0,3,1],[1,2,1]]), 0);
  testCase("withdrawNote(3, [[0,1,2],[0,1,1],[0,2,1],[0,2,2]])", () => mod.withdrawNote(3, [[0,1,2],[0,1,1],[0,2,1],[0,2,2]]), -1);
}
