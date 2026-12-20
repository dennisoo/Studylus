function run(mod, testCase) {
  testCase("contains(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10)), 6)", () => mod.contains(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10)), 6), true);
  testCase("contains(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10)), 7)", () => mod.contains(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10)), 7), false);
  testCase("contains(null, 1)", () => mod.contains(null, 1), false);
  testCase("contains(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10)), 8)", () => mod.contains(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10)), 8), true);
  testCase("contains(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10)), 10)", () => mod.contains(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10)), 10), true);
  testCase("contains(new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10)), 1)", () => mod.contains(new mod.Node(8, new mod.Node(3, new mod.Node(1), new mod.Node(6)), new mod.Node(10)), 1), true);
  testCase("contains(new Node(4), 5)", () => mod.contains(new mod.Node(4), 5), false);
}
