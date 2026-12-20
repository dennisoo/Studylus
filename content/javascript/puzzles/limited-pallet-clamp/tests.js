function run(mod, testCase) {
  testCase("palletStop(10, 8, [5,-3], 3)", () => mod.palletStop(10, 8, [5,-3], 3), 7);
  testCase("palletStop(12, 1, [-5,7], 3)", () => mod.palletStop(12, 1, [-5,7], 3), 11);
  testCase("palletStop(5, 4, [10,-10], 1000000000)", () => mod.palletStop(5, 4, [10,-10], 1000000000), 0);
  testCase("palletStop(7, 3, [3,-3], 500000000)", () => mod.palletStop(7, 3, [3,-3], 500000000), 3);
  testCase("palletStop(1000000000, 4, [2,-1], 999999999)", () => mod.palletStop(1000000000, 4, [2,-1], 999999999), 999999999);
  testCase("palletStop(20, 13, [7,-9], 0)", () => mod.palletStop(20, 13, [7,-9], 0), 13);
  testCase("palletStop(0, 0, [-4,3], 13)", () => mod.palletStop(0, 0, [-4,3], 13), 0);
  testCase("palletStop(9, 8, [], 300)", () => mod.palletStop(9, 8, [], 300), 8);
  testCase("palletStop(18, 16, [-4,1], 3)", () => mod.palletStop(18, 16, [-4,1], 3), 7);
}
