function run(mod, testCase) {
  testCase("receiptDrops([2,1], [2,0,1,0,2,0,1,0])", () => mod.receiptDrops([2,1], [2,0,1,0,2,0,1,0]), [5,7]);
  testCase("receiptDrops([1,1], [0,1,1,0,0,1,0])", () => mod.receiptDrops([1,1], [0,1,1,0,0,1,0]), [3,6]);
  testCase("receiptDrops([], [0,2,0])", () => mod.receiptDrops([], [0,2,0]), []);
  testCase("receiptDrops([2], [])", () => mod.receiptDrops([2], []), []);
  testCase("receiptDrops([1], [1,0,1])", () => mod.receiptDrops([1], [1,0,1]), []);
  testCase("receiptDrops([3,4], [0,3,0,4,0,0])", () => mod.receiptDrops([3,4], [0,3,0,4,0,0]), [2,4]);
  testCase("receiptDrops([2], [0,1,0,0,2,1,0])", () => mod.receiptDrops([2], [0,1,0,0,2,1,0]), [6]);
}
