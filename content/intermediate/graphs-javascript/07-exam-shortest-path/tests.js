function run(mod, testCase) {
  testCase('shortestPath(new Map([["a", ["c", "b"]], ["b", ["a", "d"]], ["c", ["a", "e"]], ["d", ["b", "e"]], ["e", ["c", "d"]]]), "a", "e")', () => mod.shortestPath(new Map([["a", ["c", "b"]], ["b", ["a", "d"]], ["c", ["a", "e"]], ["d", ["b", "e"]], ["e", ["c", "d"]]]), "a", "e"), ["a", "c", "e"]);
  testCase('shortestPath(new Map([["a", ["b"]], ["b", ["a"]], ["c", ["d"]], ["d", ["c"]]]), "a", "d")', () => mod.shortestPath(new Map([["a", ["b"]], ["b", ["a"]], ["c", ["d"]], ["d", ["c"]]]), "a", "d"), null);
  testCase('shortestPath(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a", "e"]], ["d", ["b", "e"]], ["e", ["d", "c"]]]), "a", "e")', () => mod.shortestPath(new Map([["a", ["b", "c"]], ["b", ["a", "d"]], ["c", ["a", "e"]], ["d", ["b", "e"]], ["e", ["d", "c"]]]), "a", "e"), ["a", "c", "e"]);
  testCase('shortestPath(new Map([["a", ["b"]], ["b", ["a"]]]), "a", "a")', () => mod.shortestPath(new Map([["a", ["b"]], ["b", ["a"]]]), "a", "a"), ["a"]);
  testCase('shortestPath(new Map([["a", ["b"]], ["b", ["a"]]]), "b", "a")', () => mod.shortestPath(new Map([["a", ["b"]], ["b", ["a"]]]), "b", "a"), ["b", "a"]);
  testCase('shortestPath(new Map([["a", ["b"]], ["b", ["a", "c"]], ["c", ["b", "d"]], ["d", ["c"]]]), "d", "a")', () => mod.shortestPath(new Map([["a", ["b"]], ["b", ["a", "c"]], ["c", ["b", "d"]], ["d", ["c"]]]), "d", "a"), ["d", "c", "b", "a"]);
  testCase('shortestPath(new Map([["a", ["b"]], ["b", ["c"]], ["c", ["a"]]]), "c", "b")', () => mod.shortestPath(new Map([["a", ["b"]], ["b", ["c"]], ["c", ["a"]]]), "c", "b"), ["c", "a", "b"]);
  testCase('shortestPath(new Map([["a", ["b"]], ["b", []]]), "b", "a")', () => mod.shortestPath(new Map([["a", ["b"]], ["b", []]]), "b", "a"), null);
}
function grow(mod, size) {
  return mod.shortestPath(new Map(Array.from({ length: size }, (_, i) => [i, i + 1 < size ? [i + 1] : []])), 0, size - 1);
}
