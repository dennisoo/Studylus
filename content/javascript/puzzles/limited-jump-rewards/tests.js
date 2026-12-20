function run(mod, testCase) {
  testCase("repairGap([0,8,2,4,6], 1)", () => mod.repairGap([0,8,2,4,6], 1), 2);
  testCase("repairGap([3,100,3], 1)", () => mod.repairGap([3,100,3], 1), 0);
  testCase("repairGap([1,5,10,14], 2)", () => mod.repairGap([1,5,10,14], 2), 13);
  testCase("repairGap([0,2,4,100,6], 1)", () => mod.repairGap([0,2,4,100,6], 1), 2);
  testCase("repairGap([8,6,0,1,2,4], 2)", () => mod.repairGap([8,6,0,1,2,4], 2), 4);
  testCase("repairGap([-4,-3,8,-2,-1], 1)", () => mod.repairGap([-4,-3,8,-2,-1], 1), 1);
  testCase("repairGap([2,2,2,2], 1)", () => mod.repairGap([2,2,2,2], 1), 0);
  testCase("repairGap([0,20,40,60,80], 1)", () => mod.repairGap([0,20,40,60,80], 1), 40);
  testCase("repairGap([0,0,2,0,3], 1)", () => mod.repairGap([0,0,2,0,3], 1), 2);
}
