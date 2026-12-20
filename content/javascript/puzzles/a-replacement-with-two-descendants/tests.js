function run(mod, testCase) {
  testCase("chooseDAGLink([[2], [2], [], []], [0, 1, 2], 3)", () => mod.chooseDAGLink([[2], [2], [], []], [0, 1, 2], 3), []);
  testCase("chooseDAGLink([[2], [2], [3], []], [0, 1, 2], 3)", () => mod.chooseDAGLink([[2], [2], [3], []], [0, 1, 2], 3), []);
  testCase("chooseDAGLink([[2], [2], [], [4], []], [0, 1, 3], 4)", () => mod.chooseDAGLink([[2], [2], [], [4], []], [0, 1, 3], 4), [0, 2, 3]);
  testCase("chooseDAGLink([[1], [2], [], []], [0, 2], 2)", () => mod.chooseDAGLink([[1], [2], [], []], [0, 2], 2), [0, 1, 2]);
  testCase("chooseDAGLink([[1], [2], [], []], [0, 1, 2], 2)", () => mod.chooseDAGLink([[1], [2], [], []], [0, 1, 2], 2), [0, 1, 3]);
  testCase("chooseDAGLink([[3], [], [], []], [0, 1], 3)", () => mod.chooseDAGLink([[3], [], [], []], [0, 1], 3), []);
  testCase("chooseDAGLink([[1, 2], [3], [3], [], []], [0, 1, 2], 3)", () => mod.chooseDAGLink([[1, 2], [3], [3], [], []], [0, 1, 2], 3), [1, 3, 4]);
}
