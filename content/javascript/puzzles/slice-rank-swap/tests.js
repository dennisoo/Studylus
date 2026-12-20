function run(mod, testCase) {
  testCase("turnedSlots(6, [[0,4],[2,5]])", () => mod.turnedSlots(6, [[0,4],[2,5]]), [0,1,2,5]);
  testCase("turnedSlots(0, [])", () => mod.turnedSlots(0, []), []);
  testCase("turnedSlots(3, [[0,2],[0,2]])", () => mod.turnedSlots(3, [[0,2],[0,2]]), []);
  testCase("turnedSlots(3, [[1,1]])", () => mod.turnedSlots(3, [[1,1]]), []);
  testCase("turnedSlots(4, [[0,3]])", () => mod.turnedSlots(4, [[0,3]]), [0,1,2,3]);
  testCase("turnedSlots(6, [[1,5],[2,4]])", () => mod.turnedSlots(6, [[1,5],[2,4]]), [1,5]);
  testCase("turnedSlots(2, [])", () => mod.turnedSlots(2, []), []);
}
