function run(mod, testCase) {
  testCase('pickSums([3, 4, 2, 1], 5)', () => mod.pickSums([3, 4, 2, 1], 5), [[3, 2], [4, 1]]);
  testCase('pickSums([5], 3)', () => mod.pickSums([5], 3), []);
  testCase('pickSums([], 0)', () => mod.pickSums([], 0), [[]]);
  testCase('pickSums([], 4)', () => mod.pickSums([], 4), []);
  testCase('pickSums([4, 1], 0)', () => mod.pickSums([4, 1], 0), [[]]);
  testCase('pickSums([1, 1], 1)', () => mod.pickSums([1, 1], 1), [[1], [1]]);
  testCase('pickSums([2, 3, 5], 5)', () => mod.pickSums([2, 3, 5], 5), [[2, 3], [5]]);
  testCase('pickSums([1, 2, 3], 6)', () => mod.pickSums([1, 2, 3], 6), [[1, 2, 3]]);
  testCase('pickSums([1, 2, 3, 4], 5)', () => mod.pickSums([1, 2, 3, 4], 5), [[1, 4], [2, 3]]);
  testCase('pickSums([1, 2, 1], 3)', () => mod.pickSums([1, 2, 1], 3), [[1, 2], [2, 1]]);
  testCase("Input stays unchanged", () => {
    const value = [2, 1];
    const result = mod.pickSums(value, 2);
    return [result, value];
  }, [[[2]], [2, 1]]);
}
