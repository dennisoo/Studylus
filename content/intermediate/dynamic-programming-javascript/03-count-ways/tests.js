function run(mod, testCase) {
  testCase('countWays(3)', () => mod.countWays(3), 4);
  testCase('countWays(0)', () => mod.countWays(0), 1);
  testCase('countWays(1)', () => mod.countWays(1), 1);
  testCase('countWays(2)', () => mod.countWays(2), 2);
  testCase('countWays(4)', () => mod.countWays(4), 7);
  testCase('countWays(5)', () => mod.countWays(5), 13);
  testCase('countWays(10)', () => mod.countWays(10), 274);
  testCase('countWays(16)', () => mod.countWays(16), 10609);
}
function grow(mod, size) {
  return mod.countWays(size);
}
