function run(mod, testCase) {
  testCase("railRows([\".++\", \".-.\", \"+--\", \"-..\"])", () => mod.railRows([".++", ".-.", "+--", "-.."]), [0, 2]);
  testCase("railRows([\"++\", \".-\"])", () => mod.railRows(["++", ".-"]), []);
  testCase("railRows([])", () => mod.railRows([]), []);
  testCase("railRows([\"+\"])", () => mod.railRows(["+"]), []);
  testCase("railRows([\"+.+\", \"-.-\"])", () => mod.railRows(["+.+", "-.-"]), [0]);
  testCase("railRows([\"++\", \"--\", \"++\", \"--\"])", () => mod.railRows(["++", "--", "++", "--"]), [0, 2]);
  testCase("railRows([\".++\", \".+-\", \"...\"])", () => mod.railRows([".++", ".+-", "..."]), []);
}
