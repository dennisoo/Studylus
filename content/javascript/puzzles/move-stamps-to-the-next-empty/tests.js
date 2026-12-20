function run(mod, testCase) {
  testCase("shiftStamps([1, 2, 0, 0], 2)", () => mod.shiftStamps([1, 2, 0, 0], 2), [0, 0, 1, 2]);
  testCase("shiftStamps([4, 0, 5, 0], 1)", () => mod.shiftStamps([4, 0, 5, 0], 1), [0, 4, 0, 5]);
  testCase("shiftStamps([], 3)", () => mod.shiftStamps([], 3), []);
  testCase("shiftStamps([1, 2, 0], 1)", () => mod.shiftStamps([1, 2, 0], 1), [1, 0, 2]);
  testCase("shiftStamps([7, 0, 7, 0], 3)", () => mod.shiftStamps([7, 0, 7, 0], 3), [0, 7, 0, 7]);
  testCase("shiftStamps([3, 0, 0], 0)", () => mod.shiftStamps([3, 0, 0], 0), [3, 0, 0]);
  testCase("shiftStamps([0, 2, 0, 4], 5)", () => mod.shiftStamps([0, 2, 0, 4], 5), [0, 0, 2, 4]);
}
