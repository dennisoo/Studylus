function run(mod, testCase) {
  testCase("checkSignFlags([1, 2, 3])", () => mod.checkSignFlags([1, 2, 3]), { allPositive: true, hasZero: false });
  testCase("checkSignFlags([1, 0, 2])", () => mod.checkSignFlags([1, 0, 2]), { allPositive: false, hasZero: true });
  testCase("checkSignFlags([])", () => mod.checkSignFlags([]), { allPositive: true, hasZero: false });
}
