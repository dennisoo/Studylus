function run(mod, testCase) {
  testCase("timedPhotos(3, [[0,-1],[0,2],[2,5],[3,-1],[3,7]])", () => mod.timedPhotos(3, [[0,-1],[0,2],[2,5],[3,-1],[3,7]]), [5,7]);
  testCase("timedPhotos(2, [[1,-1],[2,-1],[4,9]])", () => mod.timedPhotos(2, [[1,-1],[2,-1],[4,9]]), [0]);
  testCase("timedPhotos(4, [])", () => mod.timedPhotos(4, []), []);
  testCase("timedPhotos(1, [[7,4],[7,0]])", () => mod.timedPhotos(1, [[7,4],[7,0]]), []);
  testCase("timedPhotos(1, [[0,3],[0,-1],[1,8],[1,-1],[2,0]])", () => mod.timedPhotos(1, [[0,3],[0,-1],[1,8],[1,-1],[2,0]]), [3,8]);
  testCase("timedPhotos(5, [[9,-1],[9,-1],[9,6]])", () => mod.timedPhotos(5, [[9,-1],[9,-1],[9,6]]), [6]);
  testCase("timedPhotos(2, [[0,-1],[1,8],[9,4]])", () => mod.timedPhotos(2, [[0,-1],[1,8],[9,4]]), [8]);
  testCase("timedPhotos(1, [[0,-1],[0,2],[0,8]])", () => mod.timedPhotos(1, [[0,-1],[0,2],[0,8]]), [8]);
}
