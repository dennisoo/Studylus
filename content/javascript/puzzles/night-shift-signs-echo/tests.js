function run(mod, testCase) {
  testCase("echo([1, 0], [0, 1], 1)", () => mod.echo([1, 0], [0, 1], 1), 1);
  testCase("echo([1], [0], 1000000000000)", () => mod.echo([1], [0], 1000000000000), -1);
  testCase("echo([0], [0], 0)", () => mod.echo([0], [0], 0), 0);
  testCase("echo([1, 0], [0, 1], 0)", () => mod.echo([1, 0], [0, 1], 0), -1);
  testCase("echo([0, 1], [1, 0], 5)", () => mod.echo([0, 1], [1, 0], 5), 1);
  testCase("echo([2], [2], 100)", () => mod.echo([2], [2], 100), -1);
  testCase("echo([4, 0], [0], 5)", () => mod.echo([4, 0], [0], 5), 1);
}
