function run(mod, testCase) {
  testCase("edgeColumn([[2,4,8],[1,5,7,9],[],[3,8],[9]], 1)", () => mod.edgeColumn([[2,4,8],[1,5,7,9],[],[3,8],[9]], 1), 14);
  testCase("edgeColumn([], 0)", () => mod.edgeColumn([], 0), 0);
  testCase("edgeColumn([[3],[4,2],[8,9]], 0)", () => mod.edgeColumn([[3],[4,2],[8,9]], 0), 13);
  testCase("edgeColumn([[2],[],[9,6],[1,3]], 1)", () => mod.edgeColumn([[2],[],[9,6],[1,3]], 1), 7);
  testCase("edgeColumn([[1,2],[1,2]], 200)", () => mod.edgeColumn([[1,2],[1,2]], 200), 0);
  testCase("edgeColumn([[],[-7,1],[-4,3]], 1)", () => mod.edgeColumn([[],[-7,1],[-4,3]], 1), -4);
}
