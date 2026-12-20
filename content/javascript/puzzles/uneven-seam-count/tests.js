function run(mod, testCase) {
  testCase("seamKinds([[1,2,1],[2,1,2]])", () => mod.seamKinds([[1,2,1],[2,1,2]]), 1);
  testCase("seamKinds([])", () => mod.seamKinds([]), 0);
  testCase("seamKinds([[],[]])", () => mod.seamKinds([[],[]]), 0);
  testCase("seamKinds([[3]])", () => mod.seamKinds([[3]]), 0);
  testCase("seamKinds([[1,1],[2,3]])", () => mod.seamKinds([[1,1],[2,3]]), 3);
  testCase("seamKinds([[0,1],[1,2]])", () => mod.seamKinds([[0,1],[1,2]]), 2);
  testCase("seamKinds([[-2,10,-2,2]])", () => mod.seamKinds([[-2,10,-2,2]]), 2);
  testCase("seamKinds([[1,1,0],[1,2,0]])", () => mod.seamKinds([[1,1,0],[1,2,0]]), 3);
}
