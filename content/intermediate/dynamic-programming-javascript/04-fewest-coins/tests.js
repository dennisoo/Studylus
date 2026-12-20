function run(mod, testCase) {
  testCase('fewestCoins([1, 3, 4], 6)', () => mod.fewestCoins([1, 3, 4], 6), 2);
  testCase('fewestCoins([2], 3)', () => mod.fewestCoins([2], 3), null);
  testCase('fewestCoins([1, 2, 5], 11)', () => mod.fewestCoins([1, 2, 5], 11), 3);
  testCase('fewestCoins([5], 0)', () => mod.fewestCoins([5], 0), 0);
  testCase('fewestCoins([1], 1)', () => mod.fewestCoins([1], 1), 1);
  testCase('fewestCoins([5, 2], 6)', () => mod.fewestCoins([5, 2], 6), 3);
  testCase('fewestCoins([7, 3], 5)', () => mod.fewestCoins([7, 3], 5), null);
  testCase('fewestCoins([1, 5, 6, 9], 11)', () => mod.fewestCoins([1, 5, 6, 9], 11), 2);
  testCase('fewestCoins([4, 6], 2)', () => mod.fewestCoins([4, 6], 2), null);
  testCase('fewestCoins([1, 5, 8], 15)', () => mod.fewestCoins([1, 5, 8], 15), 3);
  testCase("Input stays unchanged", () => {
    const value = [4, 1, 3];
    const result = mod.fewestCoins(value, 6);
    return [result, value];
  }, [2, [4, 1, 3]]);
}
function grow(mod, size) {
  return mod.fewestCoins([1, 3, 4], size);
}
