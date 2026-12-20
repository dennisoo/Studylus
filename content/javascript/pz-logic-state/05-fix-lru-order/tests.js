function run(mod, testCase) {
  testCase("simulateStops([3, 1, 4])", () => mod.simulateStops([3, 1, 4]), 8);
  testCase("simulateStops([])", () => mod.simulateStops([]), 0);
  testCase("simulateStops([2, 2, 5])", () => mod.simulateStops([2, 2, 5]), 5);
}
