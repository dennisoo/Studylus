function run(mod, testCase) {
  testCase("finishAfterPause([3, 5], [5, 3], 2)", () => mod.finishAfterPause([3, 5], [5, 3], 2), 2);
  testCase("finishAfterPause([4, 2], [1, 5, 4], 1)", () => mod.finishAfterPause([4, 2], [1, 5, 4], 1), 3);
  testCase("finishAfterPause([], [], 2)", () => mod.finishAfterPause([], [], 2), 0);
  testCase("finishAfterPause([5], [2, 5], 1)", () => mod.finishAfterPause([5], [2, 5], 1), -1);
  testCase("finishAfterPause([3, 3], [1, 1, 5, 5], 2)", () => mod.finishAfterPause([3, 3], [1, 1, 5, 5], 2), 4);
  testCase("finishAfterPause([4, 4], [1, 5, 5], 2)", () => mod.finishAfterPause([4, 4], [1, 5, 5], 2), -1);
  testCase("finishAfterPause([1, 2, 3], [2, 1, 3], 0)", () => mod.finishAfterPause([1, 2, 3], [2, 1, 3], 0), 3);
}
