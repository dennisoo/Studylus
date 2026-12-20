function run(mod, testCase) {
  testCase('bestSection([4, -1, 3, -9, 5])', () => mod.bestSection([4, -1, 3, -9, 5]), 6);
  testCase('bestSection([5])', () => mod.bestSection([5]), 5);
  testCase('bestSection([-3, -1, -2])', () => mod.bestSection([-3, -1, -2]), -1);
  testCase('bestSection([1, 2, 3, 4])', () => mod.bestSection([1, 2, 3, 4]), 10);
  testCase('bestSection([2, -1, 3])', () => mod.bestSection([2, -1, 3]), 4);
  testCase('bestSection([4, -5, 3])', () => mod.bestSection([4, -5, 3]), 4);
  testCase('bestSection([-2, 1, -3, 4, -1, 2, 1, -5, 4])', () => mod.bestSection([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  testCase('bestSection([0, 0])', () => mod.bestSection([0, 0]), 0);
  testCase('bestSection([3, -2, 5, -10, 6])', () => mod.bestSection([3, -2, 5, -10, 6]), 6);
  testCase('bestSection([-4, 6, 7, -9])', () => mod.bestSection([-4, 6, 7, -9]), 13);
  testCase('bestSection([-1, 0])', () => mod.bestSection([-1, 0]), 0);
  testCase("Input stays unchanged", () => {
    const value = [2, 3];
    const result = mod.bestSection(value);
    return [result, value];
  }, [5, [2, 3]]);
}
