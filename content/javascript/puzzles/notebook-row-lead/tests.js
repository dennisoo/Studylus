function run(mod, testCase) {
  testCase("notebookIndex([[2,-4],[],[2,-2],[-1],[0,2,2],[0]])", () => mod.notebookIndex([[2,-4],[],[2,-2],[-1],[0,2,2],[0]]), [3,1,5,2,0,4]);
  testCase("notebookIndex([])", () => mod.notebookIndex([]), []);
  testCase("notebookIndex([[3,-9],[3,1],[3,-7]])", () => mod.notebookIndex([[3,-9],[3,1],[3,-7]]), [1,2,0]);
  testCase("notebookIndex([[0,0],[],[0]])", () => mod.notebookIndex([[0,0],[],[0]]), [0,1,2]);
  testCase("notebookIndex([[-4,100],[0,-3],[3],[0,-4,4]])", () => mod.notebookIndex([[-4,100],[0,-3],[3],[0,-4,4]]), [3,0,1,2]);
  testCase("notebookIndex([[5,-7],[5,-3],[5,-5]])", () => mod.notebookIndex([[5,-7],[5,-3],[5,-5]]), [2,0,1]);
}
