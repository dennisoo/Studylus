function run(mod, testCase) {
  testCase("ventSlot([[3,3,2],[4,2,2],[1,1,1]], [3,4,2])", () => mod.ventSlot([[3,3,2],[4,2,2],[1,1,1]], [3,4,2]), 1);
  testCase("ventSlot([], [1,2,3])", () => mod.ventSlot([], [1,2,3]), -1);
  testCase("ventSlot([[4,3,1]], [3,4,1])", () => mod.ventSlot([[4,3,1]], [3,4,1]), -1);
  testCase("ventSlot([[2,4,3],[2,4,3]], [3,4,3])", () => mod.ventSlot([[2,4,3],[2,4,3]], [3,4,3]), 0);
  testCase("ventSlot([[1,1,4],[1,1,2]], [3,2,3])", () => mod.ventSlot([[1,1,4],[1,1,2]], [3,2,3]), 1);
  testCase("ventSlot([[1,1,1]], [1,3,2])", () => mod.ventSlot([[1,1,1]], [1,3,2]), -1);
  testCase("ventSlot([[2,5,1]], [3,4,1])", () => mod.ventSlot([[2,5,1]], [3,4,1]), -1);
}
