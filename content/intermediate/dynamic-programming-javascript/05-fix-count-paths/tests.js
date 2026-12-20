function run(mod, testCase) {
  testCase('countPaths([[0, 1, 0], [0, 0, 0]])', () => mod.countPaths([[0, 1, 0], [0, 0, 0]]), 1);
  testCase('countPaths([[0, 0, 0], [0, 1, 0], [0, 0, 0]])', () => mod.countPaths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 2);
  testCase('countPaths([[0]])', () => mod.countPaths([[0]]), 1);
  testCase('countPaths([[0, 0], [0, 0]])', () => mod.countPaths([[0, 0], [0, 0]]), 2);
  testCase('countPaths([[0], [1], [0]])', () => mod.countPaths([[0], [1], [0]]), 0);
  testCase('countPaths([[0, 0, 0, 0]])', () => mod.countPaths([[0, 0, 0, 0]]), 1);
  testCase('countPaths([[0, 1, 0]])', () => mod.countPaths([[0, 1, 0]]), 0);
  testCase('countPaths([[0, 1], [1, 0]])', () => mod.countPaths([[0, 1], [1, 0]]), 0);
  testCase('countPaths([[0, 0], [0, 1]])', () => mod.countPaths([[0, 0], [0, 1]]), 0);
  testCase('countPaths([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]])', () => mod.countPaths([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]), 10);
  testCase("Input stays unchanged", () => {
    const value = [[0, 0], [1, 0]];
    const result = mod.countPaths(value);
    return [result, value];
  }, [1, [[0, 0], [1, 0]]]);
}
function grow(mod, size) {
  return mod.countPaths(Array.from({ length: size }, () => new Array(size).fill(0)));
}
