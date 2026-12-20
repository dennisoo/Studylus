function run(mod, testCase) {
  testCase('countQueens(4)', () => mod.countQueens(4), 2);
  testCase('countQueens(1)', () => mod.countQueens(1), 1);
  testCase('countQueens(2)', () => mod.countQueens(2), 0);
  testCase('countQueens(3)', () => mod.countQueens(3), 0);
  testCase('countQueens(5)', () => mod.countQueens(5), 10);
  testCase('countQueens(6)', () => mod.countQueens(6), 4);
}
