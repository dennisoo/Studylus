function run(mod, testCase) {
  testCase("dryLayers([4, -1, 2, -3])", () => mod.dryLayers([4, -1, 2, -3]), [2]);
  testCase("dryLayers([4, 2, -6])", () => mod.dryLayers([4, 2, -6]), []);
  testCase("dryLayers([])", () => mod.dryLayers([]), []);
  testCase("dryLayers([-3, 4, 0])", () => mod.dryLayers([-3, 4, 0]), [4]);
  testCase("dryLayers([4, 5, -2, 3, -4])", () => mod.dryLayers([4, 5, -2, 3, -4]), [4, 2]);
  testCase("dryLayers([4, 1, -1])", () => mod.dryLayers([4, 1, -1]), [4]);
  testCase("dryLayers([2, 3, 4, -8])", () => mod.dryLayers([2, 3, 4, -8]), [1]);
}
