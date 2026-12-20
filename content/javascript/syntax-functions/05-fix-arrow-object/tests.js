function run(mod, testCase) {
  testCase("makePoint(2, 5)", () => mod.makePoint(2, 5), { x: 2, y: 5 });
  testCase("makePoint(0, -1)", () => mod.makePoint(0, -1), { x: 0, y: -1 });
}
