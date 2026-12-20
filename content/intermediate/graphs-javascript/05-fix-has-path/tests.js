function run(mod, testCase) {
  testCase('hasPath(new Map([["a", ["b", "c"]], ["b", ["a"]], ["c", ["a", "d"]], ["d", ["c"]]]), "a", "d")', () => mod.hasPath(new Map([["a", ["b", "c"]], ["b", ["a"]], ["c", ["a", "d"]], ["d", ["c"]]]), "a", "d"), true);
  testCase('hasPath(new Map([["a", ["b"]], ["b", ["a"]], ["c", ["d"]], ["d", ["c"]]]), "a", "d")', () => mod.hasPath(new Map([["a", ["b"]], ["b", ["a"]], ["c", ["d"]], ["d", ["c"]]]), "a", "d"), false);
  testCase('hasPath(new Map([["a", ["b", "c"]], ["b", ["a"]], ["c", ["a", "d"]], ["d", ["c"]]]), "d", "b")', () => mod.hasPath(new Map([["a", ["b", "c"]], ["b", ["a"]], ["c", ["a", "d"]], ["d", ["c"]]]), "d", "b"), true);
  testCase('hasPath(new Map([["a", []]]), "a", "a")', () => mod.hasPath(new Map([["a", []]]), "a", "a"), true);
  testCase('hasPath(new Map([["a", []], ["b", []]]), "a", "b")', () => mod.hasPath(new Map([["a", []], ["b", []]]), "a", "b"), false);
  testCase('hasPath(new Map([["a", ["b"]], ["b", ["c"]], ["c", ["a"]]]), "a", "c")', () => mod.hasPath(new Map([["a", ["b"]], ["b", ["c"]], ["c", ["a"]]]), "a", "c"), true);
  testCase('hasPath(new Map([["a", ["b"]], ["b", []]]), "b", "a")', () => mod.hasPath(new Map([["a", ["b"]], ["b", []]]), "b", "a"), false);
  testCase('hasPath(new Map([["a", ["b", "c", "d"]], ["b", []], ["c", []], ["d", ["e"]], ["e", []]]), "a", "e")', () => mod.hasPath(new Map([["a", ["b", "c", "d"]], ["b", []], ["c", []], ["d", ["e"]], ["e", []]]), "a", "e"), true);
}
