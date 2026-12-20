function run(mod, testCase) {
  testCase("minDeposit(4, [3,2], [2,3])", () => mod.minDeposit(4, [3,2], [2,3]), 4);
  testCase("minDeposit(1, [2,3], [3,2])", () => mod.minDeposit(1, [2,3], [3,2]), 2);
  testCase("minDeposit(0, [1,7], [1,8])", () => mod.minDeposit(0, [1,7], [1,8]), 0);
  testCase("minDeposit(5, [2,1], [1,1])", () => mod.minDeposit(5, [2,1], [1,1]), 3);
  testCase("minDeposit(1, [1,3], [1,2])", () => mod.minDeposit(1, [1,3], [1,2]), 6);
  testCase("minDeposit(9, [4,3], [3,4])", () => mod.minDeposit(9, [4,3], [3,4]), 9);
  testCase("minDeposit(250, [1,10], [1,10])", () => mod.minDeposit(250, [1,10], [1,10]), 25000);
}
