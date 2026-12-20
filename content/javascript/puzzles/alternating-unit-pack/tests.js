function run(mod, testCase) {
  testCase("packRest(13, 5, 3)", () => mod.packRest(13, 5, 3), 0);
  testCase("packRest(4, 5, 1)", () => mod.packRest(4, 5, 1), 4);
  testCase("packRest(0, 2, 3)", () => mod.packRest(0, 2, 3), 0);
  testCase("packRest(8, 5, 3)", () => mod.packRest(8, 5, 3), 0);
  testCase("packRest(6, 5, 3)", () => mod.packRest(6, 5, 3), 1);
  testCase("packRest(12, 5, 3)", () => mod.packRest(12, 5, 3), 4);
  testCase("packRest(15, 4, 4)", () => mod.packRest(15, 4, 4), 3);
  testCase("packRest(1000000000, 2, 3)", () => mod.packRest(1000000000, 2, 3), 0);
}
