function run(mod, testCase) {
  testCase("appendCopy([1, 2], 3)", () => mod.appendCopy([1, 2], 3), [1, 2, 3]);
  testCase("appendCopy([], 'x')", () => mod.appendCopy([], "x"), ["x"]);
  testCase("does not mutate input", () => {
    const a = [1, 2];
    const b = mod.appendCopy(a, 3);
    return [a, b];
  }, [[1, 2], [1, 2, 3]]);
}
