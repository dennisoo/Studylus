function run(mod, testCase) {
  testCase("readyTime([2,2], 2, [[1,0,1],[0,0,4],[0,1,3],[1,1,8]])", () => mod.readyTime([2,2], 2, [[1,0,1],[0,0,4],[0,1,3],[1,1,8]]), 8);
  testCase("readyTime([0,3], 2, [])", () => mod.readyTime([0,3], 2, []), 0);
  testCase("readyTime([3,2], 0, [])", () => mod.readyTime([3,2], 0, []), 0);
  testCase("readyTime([1,1], 2, [[0,0,5],[0,0,5]])", () => mod.readyTime([1,1], 2, [[0,0,5],[0,0,5]]), 5);
  testCase("readyTime([2,3], 1, [[0,0,2],[0,2,1],[1,-1,0]])", () => mod.readyTime([2,3], 1, [[0,0,2],[0,2,1],[1,-1,0]]), -1);
  testCase("readyTime([2,1], 1, [[1,0,0]])", () => mod.readyTime([2,1], 1, [[1,0,0]]), 0);
  testCase("readyTime([1,2], 2, [[0,0,7],[0,0,2],[1,0,1]])", () => mod.readyTime([1,2], 2, [[0,0,7],[0,0,2],[1,0,1]]), 7);
  testCase("readyTime([1,1], 4, [])", () => mod.readyTime([1,1], 4, []), -1);
}
