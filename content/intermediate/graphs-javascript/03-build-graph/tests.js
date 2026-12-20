function run(mod, testCase) {
  testCase('buildGraph([["a", "b"], ["a", "c"]])', () => mod.buildGraph([["a", "b"], ["a", "c"]]), new Map([["a", ["b", "c"]], ["b", ["a"]], ["c", ["a"]]]));
  testCase('buildGraph([])', () => mod.buildGraph([]), new Map());
  testCase('buildGraph([["x", "y"]])', () => mod.buildGraph([["x", "y"]]), new Map([["x", ["y"]], ["y", ["x"]]]));
  testCase('buildGraph([["a", "b"], ["b", "c"], ["c", "a"]])', () => mod.buildGraph([["a", "b"], ["b", "c"], ["c", "a"]]), new Map([["a", ["b", "c"]], ["b", ["a", "c"]], ["c", ["b", "a"]]]));
  testCase('buildGraph([["a", "b"], ["c", "d"]])', () => mod.buildGraph([["a", "b"], ["c", "d"]]), new Map([["a", ["b"]], ["b", ["a"]], ["c", ["d"]], ["d", ["c"]]]));
  testCase('buildGraph([[1, 0], [0, 2]])', () => mod.buildGraph([[1, 0], [0, 2]]), new Map([[1, [0]], [0, [1, 2]], [2, [0]]]));
  testCase("Input stays unchanged", () => {
    const value = [["a", "b"]];
    const result = mod.buildGraph(value);
    return [result, value];
  }, [new Map([["a", ["b"]], ["b", ["a"]]]), [["a", "b"]]]);
}
