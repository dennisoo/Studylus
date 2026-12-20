function run(mod, testCase) {
  testCase("doorBands([\"##..\",\".##.\"], 2)", () => mod.doorBands(["##..",".##."], 2), [2,2,1]);
  testCase("doorBands([], 1)", () => mod.doorBands([], 1), []);
  testCase("doorBands([\"\",\"\"], 1)", () => mod.doorBands(["",""], 1), []);
  testCase("doorBands([\".\"], 2)", () => mod.doorBands(["."], 2), []);
  testCase("doorBands([\"##\",\"..\"], 1)", () => mod.doorBands(["##",".."], 1), [1,1]);
  testCase("doorBands([\"...\",\".#.\"], 3)", () => mod.doorBands(["...",".#."], 3), [1]);
  testCase("doorBands([\"#..\",\"..#\"], 1)", () => mod.doorBands(["#..","..#"], 1), [1,0,1]);
}
