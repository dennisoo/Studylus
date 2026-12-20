function run(mod, testCase) {
  testCase("pairsToObject([['a', 1], ['b', 2]])", () => mod.pairsToObject([["a", 1], ["b", 2]]), { a: 1, b: 2 });
  testCase("pairsToObject([])", () => mod.pairsToObject([]), {});
}
