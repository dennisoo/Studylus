function run(mod, testCase) {
  testCase("splitMarks([[2,4,1],[2,2,3],[3,1,4]], [[2,1],[2,2],[2,3],[3,2],[2,4]])", () => mod.splitMarks([[2,4,1],[2,2,3],[3,1,4]], [[2,1],[2,2],[2,3],[3,2],[2,4]]), [true,true,true,false,false]);
  testCase("splitMarks([], [])", () => mod.splitMarks([], []), []);
  testCase("splitMarks([], [[0,0],[0,0]])", () => mod.splitMarks([], [[0,0],[0,0]]), [false,false]);
  testCase("splitMarks([[1,-1,0],[1,-1,0]], [[1,-1],[1,-1],[1,0],[0,-1]])", () => mod.splitMarks([[1,-1,0],[1,-1,0]], [[1,-1],[1,-1],[1,0],[0,-1]]), [true,true,false,false]);
  testCase("splitMarks([[0,-2,-2],[0,-1,-1],[1,-2,-2]], [[0,-2],[0,-1],[1,-2]])", () => mod.splitMarks([[0,-2,-2],[0,-1,-1],[1,-2,-2]], [[0,-2],[0,-1],[1,-2]]), [true,false,false]);
  testCase("splitMarks([[0,50,49],[0,50,50]], [[0,49],[0,48]])", () => mod.splitMarks([[0,50,49],[0,50,50]], [[0,49],[0,48]]), [true,false]);
  testCase("splitMarks([[0,-50,-49],[1,-49,-49]], [[0,-50],[1,-50]])", () => mod.splitMarks([[0,-50,-49],[1,-49,-49]], [[0,-50],[1,-50]]), [false,false]);
  testCase("splitMarks([[1,1,1]], [])", () => mod.splitMarks([[1,1,1]], []), []);
}
