function run(mod, testCase) {
  testCase("dedupeOrder([3, 1, 3, 2, 1])", () => mod.dedupeOrder([3, 1, 3, 2, 1]), [3, 1, 2]);
  testCase("dedupeOrder([])", () => mod.dedupeOrder([]), []);
  testCase("dedupeOrder(['a', 'b', 'a'])", () => mod.dedupeOrder(["a", "b", "a"]), ["a", "b"]);
}
