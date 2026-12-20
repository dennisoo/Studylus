function run(mod, testCase) {
  testCase("maxFulfilled([3, 1, 2], [1, 1])", () => mod.maxFulfilled([3, 1, 2], [1, 1]), 1);
  testCase("maxFulfilled([1, 2], [1, 2, 3])", () => mod.maxFulfilled([1, 2], [1, 2, 3]), 2);
  testCase("maxFulfilled([10, 2], [2, 9])", () => mod.maxFulfilled([10, 2], [2, 9]), 1);
  testCase("maxFulfilled([], [1, 2])", () => mod.maxFulfilled([], [1, 2]), 0);
  testCase("Input stays unchanged", () => {
    const needs = [3, 1];
    const sizes = [2, 1];
    const result = mod.maxFulfilled(needs, sizes);
    return [result, needs, sizes];
  }, [1, [3, 1], [2, 1]]);
}
