function run(mod, testCase) {
  testCase("merge([2, 7], [3, 5, 9])", () => mod.merge([2, 7], [3, 5, 9]), [2, 3, 5, 7, 9]);
  testCase("merge([1, 4], [])", () => mod.merge([1, 4], []), [1, 4]);
  testCase("merge([], [6])", () => mod.merge([], [6]), [6]);
  testCase("merge([], [])", () => mod.merge([], []), []);
  testCase("merge([1, 2], [8, 9])", () => mod.merge([1, 2], [8, 9]), [1, 2, 8, 9]);
  testCase("merge([8, 9], [1, 2])", () => mod.merge([8, 9], [1, 2]), [1, 2, 8, 9]);
  testCase("merge([3, 3], [3])", () => mod.merge([3, 3], [3]), [3, 3, 3]);
  testCase("merge([0], [-1, 1])", () => mod.merge([0], [-1, 1]), [-1, 0, 1]);
  testCase("Input stays unchanged", () => {
    const left = [2, 7];
    const right = [3, 5];
    const result = mod.merge(left, right);
    return [result, left, right];
  }, [[2, 3, 5, 7], [2, 7], [3, 5]]);
}
function grow(mod, size) {
  return mod.merge(Array.from({ length: size }, (_, i) => i), Array.from({ length: size }, (_, i) => i));
}
