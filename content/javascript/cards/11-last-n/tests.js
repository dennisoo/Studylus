function run(mod, testCase) {
  testCase("lastN([10, 20, 30, 40], 2)", () => mod.lastN([10, 20, 30, 40], 2), [30, 40]);
  testCase("lastN([1, 2], 0)", () => mod.lastN([1, 2], 0), []);
  testCase("lastN([1, 2], 5)", () => mod.lastN([1, 2], 5), [1, 2]);
}
