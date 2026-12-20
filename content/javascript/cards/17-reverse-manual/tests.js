function run(mod, testCase) {
  testCase("reverseArray([1, 2, 3])", () => mod.reverseArray([1, 2, 3]), [3, 2, 1]);
  testCase("reverseArray([])", () => mod.reverseArray([]), []);
  testCase("does not mutate input", () => {
    const orig = [1, 2, 3];
    const rev = mod.reverseArray(orig);
    return [orig, rev];
  }, [[1, 2, 3], [3, 2, 1]]);
}
