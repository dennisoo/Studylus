function run(mod, testCase) {
  testCase("markerSide([5,0,2,4,0], 2, [1,2,7])", () => mod.markerSide([5,0,2,4,0], 2, [1,2,7]), -2);
  testCase("markerSide([1,2,3], 1, [1,1])", () => mod.markerSide([1,2,3], 1, [1,1]), 1);
  testCase("markerSide([1], 0, [])", () => mod.markerSide([1], 0, []), 0);
  testCase("markerSide([2,2,3], 1, [1])", () => mod.markerSide([2,2,3], 1, [1]), 0);
  testCase("markerSide([2,0,2,7,0], 2, [1])", () => mod.markerSide([2,0,2,7,0], 2, [1]), 1);
  testCase("markerSide([9,7,0], 0, [1])", () => mod.markerSide([9,7,0], 0, [1]), 0);
  testCase("markerSide([-3,-2,5,-2,4], 2, [1,2])", () => mod.markerSide([-3,-2,5,-2,4], 2, [1,2]), 0);
  testCase("markerSide([5,0,2,4,0], 2, [1])", () => mod.markerSide([5,0,2,4,0], 2, [1]), 1);
}
