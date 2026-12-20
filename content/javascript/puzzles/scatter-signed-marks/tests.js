function run(mod, testCase) {
  testCase("cardFaces([2,-1,-1,-3,8,-2,-1])", () => mod.cardFaces([2,-1,-1,-3,8,-2,-1]), [2,7,2,7,8,2,7]);
  testCase("cardFaces([])", () => mod.cardFaces([]), []);
  testCase("cardFaces([0])", () => mod.cardFaces([0]), [0]);
  testCase("cardFaces([9,-1,-1,-2])", () => mod.cardFaces([9,-1,-1,-2]), [9,0,9,9]);
  testCase("cardFaces([3,0,6,-3,-3,-3])", () => mod.cardFaces([3,0,6,-3,-3,-3]), [3,0,6,6,9,3]);
  testCase("cardFaces([4,-1,2,-1,-4,-1,-3])", () => mod.cardFaces([4,-1,2,-1,-4,-1,-3]), [4,5,2,7,5,4,2]);
  testCase("cardFaces([5,5,5])", () => mod.cardFaces([5,5,5]), [5,5,5]);
}
