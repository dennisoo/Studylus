function run(mod, testCase) {
  testCase("sortedNumbers([10, 2, 1])", () => mod.sortedNumbers([10, 2, 1]), [1, 2, 10]);
  testCase("sortedNumbers([])", () => mod.sortedNumbers([]), []);
  testCase("does not mutate input", () => {
    const a = [10, 2, 1];
    const b = mod.sortedNumbers(a);
    return [a, b];
  }, [[10, 2, 1], [1, 2, 10]]);
}
