function run(mod, testCase) {
  testCase("mostFrequent(['a', 'b', 'a', 'c', 'b'])", () => mod.mostFrequent(["a", "b", "a", "c", "b"]), "a");
  testCase("mostFrequent([1, 2, 2, 1, 2])", () => mod.mostFrequent([1, 2, 2, 1, 2]), 2);
  testCase("mostFrequent([])", () => mod.mostFrequent([]), null);
  testCase("mostFrequent(['1', 1, '1'])", () => mod.mostFrequent(["1", 1, "1"]), "1");
}
