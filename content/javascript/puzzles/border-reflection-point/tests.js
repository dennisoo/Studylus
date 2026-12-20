function run(mod, testCase) {
  testCase("bounceCell([2,4], [0,2], [-1,0])", () => mod.bounceCell([2,4], [0,2], [-1,0]), [1,2]);
  testCase("bounceCell([1,1], [0,0], [0,1])", () => mod.bounceCell([1,1], [0,0], [0,1]), [0,0]);
  testCase("bounceCell([2,4], [1,3], [0,1])", () => mod.bounceCell([2,4], [1,3], [0,1]), [1,2]);
  testCase("bounceCell([4,5], [2,3], [0,-1])", () => mod.bounceCell([4,5], [2,3], [0,-1]), [2,2]);
  testCase("bounceCell([4,5], [3,0], [1,0])", () => mod.bounceCell([4,5], [3,0], [1,0]), [2,0]);
  testCase("bounceCell([1,4], [0,1], [1,0])", () => mod.bounceCell([1,4], [0,1], [1,0]), [0,1]);
  testCase("bounceCell([4,1], [1,0], [-1,0])", () => mod.bounceCell([4,1], [1,0], [-1,0]), [0,0]);
}
