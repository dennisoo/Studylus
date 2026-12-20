function run(mod, testCase) {
  testCase("countLevels(new Node(5, new Node(2), new Node(9, new Node(7))))", () => mod.countLevels(new mod.Node(5, new mod.Node(2), new mod.Node(9, new mod.Node(7)))), 3);
  testCase("countLevels(null)", () => mod.countLevels(null), 0);
  testCase("countLevels(new Node(5))", () => mod.countLevels(new mod.Node(5)), 1);
  testCase("countLevels(new Node(5, new Node(2), new Node(9)))", () => mod.countLevels(new mod.Node(5, new mod.Node(2), new mod.Node(9))), 2);
  testCase("countLevels(new Node(1, null, new Node(2, null, new Node(3, null, new Node(4)))))", () => mod.countLevels(new mod.Node(1, null, new mod.Node(2, null, new mod.Node(3, null, new mod.Node(4))))), 4);
}
