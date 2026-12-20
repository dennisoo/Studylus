function run(mod, testCase) {
  testCase("isLeapYear(2000)", () => mod.isLeapYear(2000), true);
  testCase("isLeapYear(1900)", () => mod.isLeapYear(1900), false);
  testCase("isLeapYear(2024)", () => mod.isLeapYear(2024), true);
  testCase("isLeapYear(2023)", () => mod.isLeapYear(2023), false);
}
