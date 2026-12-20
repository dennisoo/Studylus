function run(mod, testCase) {
  testCase("levelOrder(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10)))", () => mod.levelOrder(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10))), [8, 3, 10, 1, 6]);
  testCase("levelOrder(null)", () => mod.levelOrder(null), []);
  testCase("levelOrder(new Node(4))", () => mod.levelOrder(new mod.Node(4)), [4]);
  testCase("levelOrder(new Node(1, new Node(2, new Node(4)), new Node(3, null, new Node(5, new Node(6)))))", () => mod.levelOrder(new mod.Node(1, new mod.Node(2, new mod.Node(4)), new mod.Node(3, null, new mod.Node(5, new mod.Node(6))))), [1, 2, 3, 4, 5, 6]);
  testCase("levelOrder(new Node(1, null, new Node(2, new Node(3))))", () => mod.levelOrder(new mod.Node(1, null, new mod.Node(2, new mod.Node(3)))), [1, 2, 3]);
}
