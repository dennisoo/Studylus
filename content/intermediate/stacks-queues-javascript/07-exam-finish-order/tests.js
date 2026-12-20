function run(mod, testCase) {
  testCase('finishOrder([["a", 5], ["b", 2], ["c", 3]], 2)', () => mod.finishOrder([["a", 5], ["b", 2], ["c", 3]], 2), ["b", "c", "a"]);
  testCase('finishOrder([["a", 2], ["b", 1]], 2)', () => mod.finishOrder([["a", 2], ["b", 1]], 2), ["a", "b"]);
  testCase('finishOrder([], 3)', () => mod.finishOrder([], 3), []);
  testCase('finishOrder([["a", 4], ["b", 4]], 3)', () => mod.finishOrder([["a", 4], ["b", 4]], 3), ["a", "b"]);
  testCase('finishOrder([["a", 9], ["b", 1], ["c", 4]], 3)', () => mod.finishOrder([["a", 9], ["b", 1], ["c", 4]], 3), ["b", "c", "a"]);
}
