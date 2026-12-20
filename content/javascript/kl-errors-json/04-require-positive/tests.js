function run(mod, testCase) {
  testCase("dividePositive(10, 2)", () => mod.dividePositive(10, 2), 5);
  testCase("dividePositive(9, 4)", () => mod.dividePositive(9, 4), 2.25);
  testCase("dividePositive(10, 0) throws", () => {
    try {
      mod.dividePositive(10, 0);
      return "no-error";
    } catch (err) {
      return err instanceof Error;
    }
  }, true);
  testCase("dividePositive(10, -2) throws", () => {
    try {
      mod.dividePositive(10, -2);
      return "no-error";
    } catch (err) {
      return err instanceof Error;
    }
  }, true);
}
