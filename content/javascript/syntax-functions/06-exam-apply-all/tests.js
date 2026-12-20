function run(mod, testCase) {
  testCase("applyPipeline(3, [(x) => x + 1, (x) => x * 10])", () => mod.applyPipeline(3, [(x) => x + 1, (x) => x * 10]), 40);
  testCase("applyPipeline(5, [])", () => mod.applyPipeline(5, []), 5);
  testCase("applyPipeline(2, [(x) => x * x, (x) => x - 1])", () => mod.applyPipeline(2, [(x) => x * x, (x) => x - 1]), 3);
}
