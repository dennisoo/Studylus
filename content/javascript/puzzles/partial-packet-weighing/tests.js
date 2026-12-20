function run(mod, testCase) {
  testCase("packetMass(6, 2, 3, 5)", () => mod.packetMass(6, 2, 3, 5), [3, 6]);
  testCase("packetMass(4, 2, 3, 2)", () => mod.packetMass(4, 2, 3, 2), [2, 5]);
  testCase("packetMass(0, 6, 9, 4)", () => mod.packetMass(0, 6, 9, 4), [0, 0]);
  testCase("packetMass(1, 3, 6, 3)", () => mod.packetMass(1, 3, 6, 3), [0, 0]);
  testCase("packetMass(5, 1, 2, 1)", () => mod.packetMass(5, 1, 2, 1), [0, 0]);
  testCase("packetMass(5, 2, 5, 3)", () => mod.packetMass(5, 2, 5, 3), [4, 14]);
  testCase("packetMass(4, 4, 1, 5)", () => mod.packetMass(4, 4, 1, 5), [2, 8]);
}
