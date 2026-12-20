function run(mod, testCase) {
  testCase("standChange([5,7,3,6], [[1,1],[0,-1]])", () => mod.standChange([5,7,3,6], [[1,1],[0,-1]]), 0);
  testCase("standChange([4,4,2,2], [[3,0],[0,0]])", () => mod.standChange([4,4,2,2], [[3,0],[0,0]]), 0);
  testCase("standChange([1,1,1,1], [])", () => mod.standChange([1,1,1,1], []), -1);
  testCase("standChange([4,4,4,4], [[0,0]])", () => mod.standChange([4,4,4,4], [[0,0]]), -1);
  testCase("standChange([4,5,6,7], [[0,0]])", () => mod.standChange([4,5,6,7], [[0,0]]), -1);
  testCase("standChange([5,6,2,2], [[3,-1],[0,1],[0,1]])", () => mod.standChange([5,6,2,2], [[3,-1],[0,1],[0,1]]), 1);
  testCase("standChange([3,5,2,2], [[2,-1],[3,2]])", () => mod.standChange([3,5,2,2], [[2,-1],[3,2]]), 1);
  testCase("standChange([3,4,2,2], [[1,-1]])", () => mod.standChange([3,4,2,2], [[1,-1]]), 0);
}
