function run(mod, testCase) {
  testCase("markerNeighbors([\"a\", \"b\", \"a\", \"c\"], [[0, 2], [1, 3]], 0)", () => mod.markerNeighbors(["a", "b", "a", "c"], [[0, 2], [1, 3]], 0), [2, "c", "b"]);
  testCase("markerNeighbors([\"a\"], [[0, 0]], 0)", () => mod.markerNeighbors(["a"], [[0, 0]], 0), [0, null, null]);
  testCase("markerNeighbors([\"p\", \"q\"], [], 1)", () => mod.markerNeighbors(["p", "q"], [], 1), [1, "p", null]);
  testCase("markerNeighbors([\"a\", \"b\", \"c\", \"d\"], [[0, 3], [0, 3]], 0)", () => mod.markerNeighbors(["a", "b", "c", "d"], [[0, 3], [0, 3]], 0), [0, null, "b"]);
  testCase("markerNeighbors([\"a\", \"b\", \"a\"], [[0, 2]], 2)", () => mod.markerNeighbors(["a", "b", "a"], [[0, 2]], 2), [0, null, "b"]);
  testCase("markerNeighbors([\"a\", \"a\"], [[0, 1]], 1)", () => mod.markerNeighbors(["a", "a"], [[0, 1]], 1), [0, null, "a"]);
  testCase("markerNeighbors([\"a\", \"b\", \"c\", \"d\"], [[0, 2], [1, 3]], 1)", () => mod.markerNeighbors(["a", "b", "c", "d"], [[0, 2], [1, 3]], 1), [3, "a", null]);
}
