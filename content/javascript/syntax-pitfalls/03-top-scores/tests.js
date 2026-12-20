function run(mod, testCase) {
  testCase("topScores([10, 2, 30, 5], 2)", () => mod.topScores([10, 2, 30, 5], 2), [30, 10]);
  testCase("topScores([4, 9], 0)", () => mod.topScores([4, 9], 0), []);
  testCase("does not mutate input", () => {
    const orig = [10, 2, 30, 5];
    const top = mod.topScores(orig, 2);
    return [orig, top];
  }, [[10, 2, 30, 5], [30, 10]]);
}
