function run(mod, testCase) {
  testCase("shelfSlots(\"....#...\", 2, 3, 2)", () => mod.shelfSlots("....#...", 2, 3, 2), [0, 5]);
  testCase("shelfSlots(\".....\", 2, 2, 2)", () => mod.shelfSlots(".....", 2, 2, 2), []);
  testCase("shelfSlots(\"...\", 1, 1, 1)", () => mod.shelfSlots("...", 1, 1, 1), [0, 1]);
  testCase("shelfSlots(\"...#..\", 2, 3, 0)", () => mod.shelfSlots("...#..", 2, 3, 0), [4, 0]);
  testCase("shelfSlots(\"..#..#...\", 1, 2, 2)", () => mod.shelfSlots("..#..#...", 1, 2, 2), [0, 3]);
  testCase("shelfSlots(\"##\", 1, 1, 0)", () => mod.shelfSlots("##", 1, 1, 0), []);
  testCase("shelfSlots(\"....#\", 1, 1, 2)", () => mod.shelfSlots("....#", 1, 1, 2), [0, 1]);
  testCase("shelfSlots(\"#.....#\", 1, 2, 2)", () => mod.shelfSlots("#.....#", 1, 2, 2), [1, 2]);
}
