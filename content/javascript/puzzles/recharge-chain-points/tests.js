function run(mod, testCase) {
  testCase("signalCredit([2,4,-1,-5,0,-3,-1,2])", () => mod.signalCredit([2,4,-1,-5,0,-3,-1,2]), -5);
  testCase("signalCredit([])", () => mod.signalCredit([]), 0);
  testCase("signalCredit([0,0,3,3])", () => mod.signalCredit([0,0,3,3]), 6);
  testCase("signalCredit([2,-2,2])", () => mod.signalCredit([2,-2,2]), 2);
  testCase("signalCredit([0,-5,0,0,-2,0])", () => mod.signalCredit([0,-5,0,0,-2,0]), -14);
  testCase("signalCredit([0,0])", () => mod.signalCredit([0,0]), 0);
  testCase("signalCredit([-3,-7,4,0,5,-4])", () => mod.signalCredit([-3,-7,4,0,5,-4]), 3);
}
