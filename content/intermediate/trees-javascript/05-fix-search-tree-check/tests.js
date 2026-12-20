function run(mod, testCase) {
  testCase("isSearchTree(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10)))", () => mod.isSearchTree(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10))), true);
  testCase("isSearchTree(new Node(8, new Node(3, null, new Node(10)), new Node(12)))", () => mod.isSearchTree(new mod.Node(8, new mod.Node(3, null, new mod.Node(10)), new mod.Node(12))), false);
  testCase("isSearchTree(new Node(2, new Node(5)))", () => mod.isSearchTree(new mod.Node(2, new mod.Node(5))), false);
  testCase("isSearchTree(new Node(0, null, new Node(-1)))", () => mod.isSearchTree(new mod.Node(0, null, new mod.Node(-1))), false);
  testCase("isSearchTree(new Node(0, new Node(1)))", () => mod.isSearchTree(new mod.Node(0, new mod.Node(1))), false);
  testCase("isSearchTree(null)", () => mod.isSearchTree(null), true);
  testCase("isSearchTree(new Node(8, new Node(3), new Node(10, new Node(6))))", () => mod.isSearchTree(new mod.Node(8, new mod.Node(3), new mod.Node(10, new mod.Node(6)))), false);
  testCase("isSearchTree(new Node(5, new Node(5)))", () => mod.isSearchTree(new mod.Node(5, new mod.Node(5))), false);
  testCase("isSearchTree(new Node(8, new Node(3, null, new Node(6, new Node(4))), new Node(10)))", () => mod.isSearchTree(new mod.Node(8, new mod.Node(3, null, new mod.Node(6, new mod.Node(4))), new mod.Node(10))), true);
}
