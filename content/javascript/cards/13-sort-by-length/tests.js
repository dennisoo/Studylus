function run(mod, testCase) {
  testCase("sortByLength(['pear', 'hi', 'cat'])", () => mod.sortByLength(["pear", "hi", "cat"]), ["hi", "cat", "pear"]);
  testCase("sortByLength([])", () => mod.sortByLength([]), []);
  testCase("preserves tie order and input", () => {
    const orig = ["bb", "a", "cc"];
    const res = mod.sortByLength(orig);
    return [orig, res];
  }, [["bb", "a", "cc"], ["a", "bb", "cc"]]);
}
