function run(mod, testCase) {
  testCase("trainStart([\"a\", \"b\", \"c\"], [\"a\", \"c\"])", () => mod.trainStart(["a", "b", "c"], ["a", "c"]), [1, -1]);
  testCase("trainStart([\"a\", \"b\"], [])", () => mod.trainStart(["a", "b"], []), []);
  testCase("trainStart([], [\"a\"])", () => mod.trainStart([], ["a"]), []);
  testCase("trainStart([\"a\", \"b\", \"c\"], [\"a\", \"b\", \"c\"])", () => mod.trainStart(["a", "b", "c"], ["a", "b", "c"]), [0, 1]);
  testCase("trainStart([\"a\", \"x\"], [\"a\", \"a\"])", () => mod.trainStart(["a", "x"], ["a", "a"]), []);
  testCase("trainStart([\"a\"], [\"a\"])", () => mod.trainStart(["a"], ["a"]), []);
}
