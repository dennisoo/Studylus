function run(mod, testCase) {
  testCase("stampRuns(\"a212:99r302\")", () => mod.stampRuns("a212:99r302"), [[5, 3], [5, 8]]);
  testCase("stampRuns(\":12a01\")", () => mod.stampRuns(":12a01"), [[1, 5]]);
  testCase("stampRuns(\"\")", () => mod.stampRuns(""), []);
  testCase("stampRuns(\"90\")", () => mod.stampRuns("90"), [[9, 0]]);
  testCase("stampRuns(\"00:5x2\")", () => mod.stampRuns("00:5x2"), [[0, 1], [2, 5]]);
  testCase("stampRuns(\":::120\")", () => mod.stampRuns(":::120"), []);
  testCase("stampRuns(\"31a990z5\")", () => mod.stampRuns("31a990z5"), [[4, 0], [18, 4], [5, 7]]);
}
