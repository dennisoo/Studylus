function run(mod, testCase) {
  testCase("cleaningVisits([3,0,1], [1,1,3,15])", () => mod.cleaningVisits([3,0,1], [1,1,3,15]), [1,2,0,-1]);
  testCase("cleaningVisits([5,3], [1,5,7])", () => mod.cleaningVisits([5,3], [1,5,7]), [-1,0,1]);
  testCase("cleaningVisits([], [0,15])", () => mod.cleaningVisits([], [0,15]), [-1,-1]);
  testCase("cleaningVisits([0,0,1], [0,0,0])", () => mod.cleaningVisits([0,0,1], [0,0,0]), [0,1,-1]);
  testCase("cleaningVisits([8,8,7], [])", () => mod.cleaningVisits([8,8,7], []), []);
  testCase("cleaningVisits([8,3,8,1], [3,15,8,1])", () => mod.cleaningVisits([8,3,8,1], [3,15,8,1]), [1,0,2,3]);
}
