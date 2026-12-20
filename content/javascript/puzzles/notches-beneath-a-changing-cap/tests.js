function run(mod, testCase) {
  testCase("capNotches(10, 4, 3)", () => mod.capNotches(10, 4, 3), 16);
  testCase("capNotches(3, 5, 2)", () => mod.capNotches(3, 5, 2), 1);
  testCase("capNotches(0, 5, 8)", () => mod.capNotches(0, 5, 8), 0);
  testCase("capNotches(4, 4, 4)", () => mod.capNotches(4, 4, 4), 6);
  testCase("capNotches(10, 1, 1)", () => mod.capNotches(10, 1, 1), 45);
  testCase("capNotches(6, 2, 2)", () => mod.capNotches(6, 2, 2), 4);
  testCase("capNotches(14, 5, 1)", () => mod.capNotches(14, 5, 1), 7);
  testCase("capNotches(3, 1, 5)", () => mod.capNotches(3, 1, 5), 3);
}
