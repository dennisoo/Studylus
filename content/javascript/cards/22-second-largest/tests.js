function run(mod, testCase) {
  testCase("secondLargest([5, 1, 5, 3])", () => mod.secondLargest([5, 1, 5, 3]), 3);
  testCase("secondLargest([4, 4])", () => mod.secondLargest([4, 4]), null);
  testCase("secondLargest([-10, -2, -5])", () => mod.secondLargest([-10, -2, -5]), -5);
  testCase("secondLargest([])", () => mod.secondLargest([]), null);
}
