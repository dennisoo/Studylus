function run(mod, testCase) {
  testCase("finiteNumbers([1, NaN, '2', Infinity, 0, -5])", () => mod.finiteNumbers([1, NaN, "2", Infinity, 0, -5]), [1, 0, -5]);
  testCase("finiteNumbers([])", () => mod.finiteNumbers([]), []);
  testCase("finiteNumbers([null, -Infinity, 42])", () => mod.finiteNumbers([null, -Infinity, 42]), [42]);
}
