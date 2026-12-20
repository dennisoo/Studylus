function run(mod, testCase) {
  testCase('visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a"]], ["d", ["b"]]]), "a")', () => mod.visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a"]], ["d", ["b"]]]), "a"), ["a", "b", "c", "d"]);
  testCase('visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a"]], ["d", ["b"]]]), "d")', () => mod.visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a"]], ["d", ["b"]]]), "d"), ["d", "b", "a", "c"]);
  testCase('visitOrder(new Map([["a", []]]), "a")', () => mod.visitOrder(new Map([["a", []]]), "a"), ["a"]);
  testCase('visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a", "d"]], ["d", ["b", "c", "e"]], ["e", ["d"]]]), "a")', () => mod.visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a", "d"]], ["d", ["b", "c", "e"]], ["e", ["d"]]]), "a"), ["a", "b", "c", "d", "e"]);
  testCase('visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a", "d"]], ["d", ["b", "c", "e"]], ["e", ["d"]]]), "d")', () => mod.visitOrder(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a", "d"]], ["d", ["b", "c", "e"]], ["e", ["d"]]]), "d"), ["d", "b", "c", "e", "a"]);
  testCase('visitOrder(new Map([["a", ["b"]], ["b", ["a"]], ["c", ["d"]], ["d", ["c"]]]), "c")', () => mod.visitOrder(new Map([["a", ["b"]], ["b", ["a"]], ["c", ["d"]], ["d", ["c"]]]), "c"), ["c", "d"]);
  testCase('visitOrder(new Map([["a", ["b"]], ["b", ["c"]], ["c", ["a"]]]), "b")', () => mod.visitOrder(new Map([["a", ["b"]], ["b", ["c"]], ["c", ["a"]]]), "b"), ["b", "c", "a"]);
  testCase('visitOrder(new Map([[0, [2, 1]], [1, [0]], [2, [0]]]), 0)', () => mod.visitOrder(new Map([[0, [2, 1]], [1, [0]], [2, [0]]]), 0), [0, 2, 1]);
  testCase("Input stays unchanged", () => {
    const value = new Map([["a", ["b"]], ["b", ["a"]]]);
    const result = mod.visitOrder(value, "a");
    return [result, value];
  }, [["a", "b"], new Map([["a", ["b"]], ["b", ["a"]]])]);
}
function grow(mod, size) {
  return mod.visitOrder(new Map(Array.from({ length: size }, (_, i) => [i, i + 1 < size ? [i + 1] : []])), 0);
}
