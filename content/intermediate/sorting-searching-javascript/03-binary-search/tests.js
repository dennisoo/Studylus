function run(mod, testCase) {
  testCase("findPosition([3, 8, 14, 21, 29], 21)", () => mod.findPosition([3, 8, 14, 21, 29], 21), 3);
  testCase("findPosition([3, 8, 14, 21, 29], 10)", () => mod.findPosition([3, 8, 14, 21, 29], 10), -1);
  testCase("findPosition([7], 7)", () => mod.findPosition([7], 7), 0);
  testCase("findPosition([], 5)", () => mod.findPosition([], 5), -1);
  testCase("findPosition([7], 3)", () => mod.findPosition([7], 3), -1);
  testCase("findPosition([3, 8, 14, 21, 29], 3)", () => mod.findPosition([3, 8, 14, 21, 29], 3), 0);
  testCase("findPosition([3, 8, 14, 21, 29], 29)", () => mod.findPosition([3, 8, 14, 21, 29], 29), 4);
  testCase("findPosition([3, 8, 14, 21, 29], 8)", () => mod.findPosition([3, 8, 14, 21, 29], 8), 1);
  testCase("findPosition([3, 8, 14, 21, 29], 50)", () => mod.findPosition([3, 8, 14, 21, 29], 50), -1);
  testCase("findPosition([4, 6], 6)", () => mod.findPosition([4, 6], 6), 1);
}
function grow(mod, size) {
  return mod.findPosition(Array.from({ length: size }, (_, i) => i), size);
}
