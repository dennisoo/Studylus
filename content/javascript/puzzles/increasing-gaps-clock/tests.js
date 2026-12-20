function run(mod, testCase) {
  testCase("ringCount(10, 1, 1)", () => mod.ringCount(10, 1, 1), 2);
  testCase("ringCount(12, 1, 1)", () => mod.ringCount(12, 1, 1), 3);
  testCase("ringCount(0, 5, 0)", () => mod.ringCount(0, 5, 0), 0);
  testCase("ringCount(5, 5, 4)", () => mod.ringCount(5, 5, 4), 1);
  testCase("ringCount(7, 1, 0)", () => mod.ringCount(7, 1, 0), 3);
  testCase("ringCount(8, 3, 2)", () => mod.ringCount(8, 3, 2), 1);
  testCase("ringCount(1000000000, 1, 0)", () => mod.ringCount(1000000000, 1, 0), 29);
}
