function run(mod, testCase) {
  testCase('countGroups(new Map([["a", ["b"]], ["b", ["a"]], ["c", []]]))', () => mod.countGroups(new Map([["a", ["b"]], ["b", ["a"]], ["c", []]])), 2);
  testCase('countGroups(new Map())', () => mod.countGroups(new Map()), 0);
  testCase('countGroups(new Map([["a", []]]))', () => mod.countGroups(new Map([["a", []]])), 1);
  testCase('countGroups(new Map([["a", ["b"]], ["b", ["a", "c"]], ["c", ["b", "d"]], ["d", ["c"]]]))', () => mod.countGroups(new Map([["a", ["b"]], ["b", ["a", "c"]], ["c", ["b", "d"]], ["d", ["c"]]])), 1);
  testCase('countGroups(new Map([["a", ["b", "c"]], ["b", ["a", "c"]], ["c", ["a", "b"]]]))', () => mod.countGroups(new Map([["a", ["b", "c"]], ["b", ["a", "c"]], ["c", ["a", "b"]]])), 1);
  testCase('countGroups(new Map([["a", []], ["b", []], ["c", []]]))', () => mod.countGroups(new Map([["a", []], ["b", []], ["c", []]])), 3);
  testCase('countGroups(new Map([["a", ["d"]], ["b", ["c"]], ["c", ["b"]], ["d", ["a", "e"]], ["e", ["d"]], ["f", []]]))', () => mod.countGroups(new Map([["a", ["d"]], ["b", ["c"]], ["c", ["b"]], ["d", ["a", "e"]], ["e", ["d"]], ["f", []]])), 3);
  testCase('countGroups(new Map([[0, [1]], [1, [0]], [2, [3]], [3, [2]]]))', () => mod.countGroups(new Map([[0, [1]], [1, [0]], [2, [3]], [3, [2]]])), 2);
}
function grow(mod, size) {
  return mod.countGroups(new Map(Array.from({ length: size }, (_, i) => [i, [i - 1, i + 1].filter((j) => j >= 0 && j < size)])));
}
