function run(mod, testCase) {
  testCase("medianPoint([-5, 1, 7], [0, 2, 10])", () => mod.medianPoint([-5, 1, 7], [0, 2, 10]), 1);
  testCase("medianPoint([2, -2], [0, 0, 9])", () => mod.medianPoint([2, -2], [0, 0, 9]), -2);
  testCase("medianPoint([], [1, 2, 3])", () => mod.medianPoint([], [1, 2, 3]), null);
  testCase("medianPoint([5, 10], [0, 10, 100])", () => mod.medianPoint([5, 10], [0, 10, 100]), 5);
  testCase("medianPoint([1000000, -1000000], [0, 0, 0])", () => mod.medianPoint([1000000, -1000000], [0, 0, 0]), -1000000);
}
