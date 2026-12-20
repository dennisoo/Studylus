function run(mod, testCase) {
  testCase("teaPots(3, 4, [[0,2],[3,2],[7,1]])", () => mod.teaPots(3, 4, [[0,2],[3,2],[7,1]]), [3,2,2]);
  testCase("teaPots(2, 5, [[0,5],[0,1]])", () => mod.teaPots(2, 5, [[0,5],[0,1]]), [3,0,0]);
  testCase("teaPots(7, 3, [])", () => mod.teaPots(7, 3, []), [0,0,0]);
  testCase("teaPots(4, 1, [[8,1],[9,1]])", () => mod.teaPots(4, 1, [[8,1],[9,1]]), [2,3,3]);
  testCase("teaPots(1, 1, [[2,1],[9,4]])", () => mod.teaPots(1, 1, [[2,1],[9,4]]), [5,0,0]);
  testCase("teaPots(5, 3, [[0,1],[2,1],[3,5]])", () => mod.teaPots(5, 3, [[0,1],[2,1],[3,5]]), [2,3,0]);
  testCase("teaPots(3, 2, [[5,6],[9,1]])", () => mod.teaPots(3, 2, [[5,6],[9,1]]), [3,0,2]);
}
