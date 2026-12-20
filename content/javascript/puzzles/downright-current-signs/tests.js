function run(mod, testCase) {
  testCase("currentBends([[0,0,0,0,0],[0,3,0,0,0],[0,0,3,0,0],[0,0,0,0,0],[0,0,0,0,4]])", () => mod.currentBends([[0,0,0,0,0],[0,3,0,0,0],[0,0,3,0,0],[0,0,0,0,0],[0,0,0,0,4]]), [2,1]);
  testCase("currentBends([])", () => mod.currentBends([]), [0,0]);
  testCase("currentBends([[],[]])", () => mod.currentBends([[],[]]), [0,0]);
  testCase("currentBends([[4,0,0],[0,-2,0],[0,0,4]])", () => mod.currentBends([[4,0,0],[0,-2,0],[0,0,4]]), [0,1]);
  testCase("currentBends([[2,0,0,0],[0,2,0,0],[0,0,1,0],[0,0,0,1]])", () => mod.currentBends([[2,0,0,0],[0,2,0,0],[0,0,1,0],[0,0,0,1]]), [0,0]);
  testCase("currentBends([[0,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,2]])", () => mod.currentBends([[0,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,2]]), [0,0]);
  testCase("currentBends([[0,0,3],[0,5,0],[1,0,6]])", () => mod.currentBends([[0,0,3],[0,5,0],[1,0,6]]), [0,0]);
  testCase("currentBends([[0,2,0,0,0],[0,0,-1,0,0],[0,0,0,-1,0],[0,0,0,0,2]])", () => mod.currentBends([[0,2,0,0,0],[0,0,-1,0,0],[0,0,0,-1,0],[0,0,0,0,2]]), [0,2]);
  testCase("currentBends([[0,0,0],[0,0,0],[0,3,0],[0,0,0]])", () => mod.currentBends([[0,0,0],[0,0,0],[0,3,0],[0,0,0]]), [1,0]);
}
