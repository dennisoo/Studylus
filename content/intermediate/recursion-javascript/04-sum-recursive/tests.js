function run(mod, testCase) {
  testCase("sumRecursive([3, 7, -2])", () => mod.sumRecursive([3, 7, -2]), 8);
  testCase("sumRecursive([])", () => mod.sumRecursive([]), 0);
  testCase("sumRecursive([5])", () => mod.sumRecursive([5]), 5);
  testCase("sumRecursive([-4, -6])", () => mod.sumRecursive([-4, -6]), -10);
}
