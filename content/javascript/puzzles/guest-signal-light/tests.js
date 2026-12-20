function run(mod, testCase) {
  testCase("lastGuest(\"LS\")", () => mod.lastGuest("LS"), "Ada");
  testCase("lastGuest(\"SLR\")", () => mod.lastGuest("SLR"), "Ada");
  testCase("lastGuest(\"\")", () => mod.lastGuest(""), "");
  testCase("lastGuest(\"SSS\")", () => mod.lastGuest("SSS"), "");
  testCase("lastGuest(\"RRSSS\")", () => mod.lastGuest("RRSSS"), "Bo");
  testCase("lastGuest(\"SLS\")", () => mod.lastGuest("SLS"), "Bo");
  testCase("lastGuest(\"SSLL\")", () => mod.lastGuest("SSLL"), "Ada");
}
