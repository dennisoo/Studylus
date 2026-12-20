function run(mod, testCase) {
  testCase("lastingLead([4,-3,1,2], 1)", () => mod.lastingLead([4,-3,1,2], 1), 2);
  testCase("lastingLead([2,-2], 0)", () => mod.lastingLead([2,-2], 0), -1);
  testCase("lastingLead([], -2)", () => mod.lastingLead([], -2), -1);
  testCase("lastingLead([0,0], -1)", () => mod.lastingLead([0,0], -1), 0);
  testCase("lastingLead([3,0,-1], 2)", () => mod.lastingLead([3,0,-1], 2), -1);
  testCase("lastingLead([-3,2,1], -1)", () => mod.lastingLead([-3,2,1], -1), 2);
  testCase("lastingLead([1,1,1], 2)", () => mod.lastingLead([1,1,1], 2), 2);
}
