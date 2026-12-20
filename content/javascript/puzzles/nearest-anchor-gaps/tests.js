function run(mod, testCase) {
  testCase("anchorLayouts(5, [[2,2]])", () => mod.anchorLayouts(5, [[2,2]]), 3);
  testCase("anchorLayouts(5, [[2,2],[0,1]])", () => mod.anchorLayouts(5, [[2,2],[0,1]]), 0);
  testCase("anchorLayouts(0, [])", () => mod.anchorLayouts(0, []), 1);
  testCase("anchorLayouts(2, [[0,0],[1,1]])", () => mod.anchorLayouts(2, [[0,0],[1,1]]), 1);
  testCase("anchorLayouts(4, [[0,1],[3,0],[0,1]])", () => mod.anchorLayouts(4, [[0,1],[3,0],[0,1]]), 2);
  testCase("anchorLayouts(5, [[2,1],[1,1]])", () => mod.anchorLayouts(5, [[2,1],[1,1]]), 2);
  testCase("anchorLayouts(8, [[2,2],[6,2]])", () => mod.anchorLayouts(8, [[2,2],[6,2]]), 2);
  testCase("anchorLayouts(6, [[0,5],[5,0]])", () => mod.anchorLayouts(6, [[0,5],[5,0]]), 1);
  testCase("anchorLayouts(11, [])", () => mod.anchorLayouts(11, []), 30);
}
