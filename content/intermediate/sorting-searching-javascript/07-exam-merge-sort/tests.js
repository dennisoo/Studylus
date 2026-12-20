function run(mod, testCase) {
  testCase("mergeSort([5, 2, 9, 1])", () => mod.mergeSort([5, 2, 9, 1]), [1, 2, 5, 9]);
  testCase("mergeSort([])", () => mod.mergeSort([]), []);
  testCase("mergeSort([7])", () => mod.mergeSort([7]), [7]);
  testCase("mergeSort([3, 1, 2])", () => mod.mergeSort([3, 1, 2]), [1, 2, 3]);
  testCase("mergeSort([6, 5, 4, 3, 2, 1])", () => mod.mergeSort([6, 5, 4, 3, 2, 1]), [1, 2, 3, 4, 5, 6]);
  testCase("mergeSort([2, 1, 2, 1, 2])", () => mod.mergeSort([2, 1, 2, 1, 2]), [1, 1, 2, 2, 2]);
  testCase("mergeSort([0, -4, 12, -4, 8])", () => mod.mergeSort([0, -4, 12, -4, 8]), [-4, -4, 0, 8, 12]);
  testCase("Input stays unchanged", () => {
    const numbers = [3, 1, 2];
    const result = mod.mergeSort(numbers);
    return [result, numbers];
  }, [[1, 2, 3], [3, 1, 2]]);
}
function grow(mod, size) {
  return mod.mergeSort(Array.from({ length: size }, (_, i) => size - i));
}
