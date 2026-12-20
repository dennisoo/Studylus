function run(mod, testCase) {
  testCase('fewestBoats([70, 50, 80, 50], 100)', () => mod.fewestBoats([70, 50, 80, 50], 100), 3);
  testCase('fewestBoats([], 10)', () => mod.fewestBoats([], 10), 0);
  testCase('fewestBoats([5], 5)', () => mod.fewestBoats([5], 5), 1);
  testCase('fewestBoats([1, 2], 3)', () => mod.fewestBoats([1, 2], 3), 1);
  testCase('fewestBoats([3, 2, 2, 1], 3)', () => mod.fewestBoats([3, 2, 2, 1], 3), 3);
  testCase('fewestBoats([1, 1, 1, 1], 5)', () => mod.fewestBoats([1, 1, 1, 1], 5), 2);
  testCase('fewestBoats([5, 5, 5], 5)', () => mod.fewestBoats([5, 5, 5], 5), 3);
  testCase('fewestBoats([1, 2, 3, 4], 5)', () => mod.fewestBoats([1, 2, 3, 4], 5), 2);
  testCase('fewestBoats([4, 1, 5, 2, 3], 6)', () => mod.fewestBoats([4, 1, 5, 2, 3], 6), 3);
  testCase('fewestBoats([1, 9, 1, 9], 10)', () => mod.fewestBoats([1, 9, 1, 9], 10), 2);
  testCase('fewestBoats([10, 9, 2, 1], 11)', () => mod.fewestBoats([10, 9, 2, 1], 11), 2);
  testCase('fewestBoats([3, 3, 3], 5)', () => mod.fewestBoats([3, 3, 3], 5), 3);
  testCase("Input stays unchanged", () => {
    const value = [3, 1];
    const result = mod.fewestBoats(value, 4);
    return [result, value];
  }, [1, [3, 1]]);
}
function grow(mod, size) {
  return mod.fewestBoats(Array.from({ length: size }, (_, i) => 1 + (i % 5)), 6);
}
