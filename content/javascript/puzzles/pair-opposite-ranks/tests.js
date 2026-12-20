function run(mod, testCase) {
  testCase("rankPartners([5,2,5,1])", () => mod.rankPartners([5,2,5,1]), [1,0,3,2]);
  testCase("rankPartners([])", () => mod.rankPartners([]), []);
  testCase("rankPartners([8])", () => mod.rankPartners([8]), [-1]);
  testCase("rankPartners([4,4,4])", () => mod.rankPartners([4,4,4]), [2,-1,0]);
  testCase("rankPartners([-2,5,0,9,3])", () => mod.rankPartners([-2,5,0,9,3]), [3,2,1,0,-1]);
  testCase("rankPartners([9,10,2,9])", () => mod.rankPartners([9,10,2,9]), [3,2,1,0]);
}
