function run(mod, testCase) {
  testCase("sortNumbers([5, 2, 9, 1])", () => mod.sortNumbers([5, 2, 9, 1]), [1, 2, 5, 9]);
  testCase("sortNumbers([1, 2, 3])", () => mod.sortNumbers([1, 2, 3]), [1, 2, 3]);
  testCase("sortNumbers([])", () => mod.sortNumbers([]), []);
  testCase("sortNumbers([4, 3, 2, 1])", () => mod.sortNumbers([4, 3, 2, 1]), [1, 2, 3, 4]);
  testCase("sortNumbers([3, 1, 3, 2])", () => mod.sortNumbers([3, 1, 3, 2]), [1, 2, 3, 3]);
  testCase("sortNumbers([0, -5, 10, -1])", () => mod.sortNumbers([0, -5, 10, -1]), [-5, -1, 0, 10]);
  testCase("Input stays unchanged", () => {
    const numbers = [3, 1, 2];
    const result = mod.sortNumbers(numbers);
    return [result, numbers];
  }, [[1, 2, 3], [3, 1, 2]]);
}
