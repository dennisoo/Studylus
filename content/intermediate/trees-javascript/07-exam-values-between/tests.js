function run(mod, testCase) {
  testCase("valuesBetween(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10, null, new Node(14))), 3, 10)", () => mod.valuesBetween(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10, null, new mod.Node(14))), 3, 10), [3, 6, 8, 10]);
  testCase("valuesBetween(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10, null, new Node(14))), 4, 5)", () => mod.valuesBetween(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10, null, new mod.Node(14))), 4, 5), []);
  testCase("valuesBetween(null, 1, 9)", () => mod.valuesBetween(null, 1, 9), []);
  testCase("valuesBetween(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10, null, new Node(14))), 0, 20)", () => mod.valuesBetween(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10, null, new mod.Node(14))), 0, 20), [1, 3, 6, 8, 10, 14]);
  testCase("valuesBetween(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10, null, new Node(14))), 9, 20)", () => mod.valuesBetween(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10, null, new mod.Node(14))), 9, 20), [10, 14]);
  testCase("valuesBetween(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10, null, new Node(14))), 1, 1)", () => mod.valuesBetween(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10, null, new mod.Node(14))), 1, 1), [1]);
}
