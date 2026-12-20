function run(mod, testCase) {
  testCase("elbowLights([3,4], [1,1], 0, 2)", () => mod.elbowLights([3,4], [1,1], 0, 2), [[0,1],[1,1],[1,2],[1,3]]);
  testCase("elbowLights([1,1], [0,0], 2, 5)", () => mod.elbowLights([1,1], [0,0], 2, 5), [[0,0]]);
  testCase("elbowLights([2,2], [1,1], 1, 0)", () => mod.elbowLights([2,2], [1,1], 1, 0), [[1,1]]);
  testCase("elbowLights([2,3], [0,0], 1, 2)", () => mod.elbowLights([2,3], [0,0], 1, 2), [[0,0],[0,1],[0,2],[1,0]]);
  testCase("elbowLights([2,3], [0,1], 2, 2)", () => mod.elbowLights([2,3], [0,1], 2, 2), [[0,0],[0,1],[1,1]]);
  testCase("elbowLights([3,3], [1,1], 3, 1)", () => mod.elbowLights([3,3], [1,1], 3, 1), [[0,1],[1,0],[1,1]]);
}
