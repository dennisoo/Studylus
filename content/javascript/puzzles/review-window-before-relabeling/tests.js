function run(mod, testCase) {
  testCase("relabelRecords([\"a\", \"b\", \"a\"], [[1, \"a\"], [2, \"b\"]])", () => mod.relabelRecords(["a", "b", "a"], [[1, "a"], [2, "b"]]), [["b", 1], ["a", 0]]);
  testCase("relabelRecords([\"a\", \"a\"], [[1, \"a\"], [0, \"a\"]])", () => mod.relabelRecords(["a", "a"], [[1, "a"], [0, "a"]]), [["a", 1], ["a", 0]]);
  testCase("relabelRecords([], [])", () => mod.relabelRecords([], []), []);
  testCase("relabelRecords([\"x\"], [[0, \"x\"], [0, \"y\"], [0, \"y\"]])", () => mod.relabelRecords(["x"], [[0, "x"], [0, "y"], [0, "y"]]), [["x", 0], ["x", 0], ["y", 0]]);
  testCase("relabelRecords([\"x\", \"x\", \"y\"], [[2, \"x\"], [0, \"y\"], [2, \"y\"]])", () => mod.relabelRecords(["x", "x", "y"], [[2, "x"], [0, "y"], [2, "y"]]), [["y", 2], ["x", 0], ["x", 1]]);
}
