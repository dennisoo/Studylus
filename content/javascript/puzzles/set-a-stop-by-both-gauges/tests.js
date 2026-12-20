function run(mod, testCase) {
  testCase("gaugeStop([[5, \"a\"], [-4, \"b\"], [2, \"a\"], [0, \"c\"]], 2, 0, 2)", () => mod.gaugeStop([[5, "a"], [-4, "b"], [2, "a"], [0, "c"]], 2, 0, 2), 2);
  testCase("gaugeStop([[0, \"a\"], [3, \"b\"], [-3, \"a\"], [0, \"b\"]], 2, 2, 1)", () => mod.gaugeStop([[0, "a"], [3, "b"], [-3, "a"], [0, "b"]], 2, 2, 1), 1);
  testCase("gaugeStop([], 1, 0, 0)", () => mod.gaugeStop([], 1, 0, 0), 0);
  testCase("gaugeStop([[1, \"a\"], [0, \"a\"]], 2, 8, 2)", () => mod.gaugeStop([[1, "a"], [0, "a"]], 2, 8, 2), -1);
  testCase("gaugeStop([[1, \"x\"], [0, \"y\"]], 8, 1, 1)", () => mod.gaugeStop([[1, "x"], [0, "y"]], 8, 1, 1), 1);
  testCase("gaugeStop([[-2, \"a\"], [1, \"b\"]], 1, -2, 1)", () => mod.gaugeStop([[-2, "a"], [1, "b"]], 1, -2, 1), 1);
}
