function run(mod, testCase) {
  testCase("intersection([1, 2, 2, 3], [3, 2, 4])", () => mod.intersection([1, 2, 2, 3], [3, 2, 4]), [2, 3]);
  testCase("intersection([1], [2])", () => mod.intersection([1], [2]), []);
  testCase("intersection([], [1, 2])", () => mod.intersection([], [1, 2]), []);
}
function grow(mod, size) {
  const a = Array.from({ length: size }, (_, i) => i);
  const b = Array.from({ length: size }, (_, i) => i + Math.floor(size / 2));
  return mod.intersection(a, b);
}
