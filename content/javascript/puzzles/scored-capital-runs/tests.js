function run(mod, testCase) {
  testCase("nameplate(\"AAAAAA-xABBC\")", () => mod.nameplate("AAAAAA-xABBC"), "ABBC");
  testCase("nameplate(\"\")", () => mod.nameplate(""), "");
  testCase("nameplate(\"Z\")", () => mod.nameplate("Z"), "");
  testCase("nameplate(\"AAZ7YAA\")", () => mod.nameplate("AAZ7YAA"), "AAZ");
  testCase("nameplate(\"ab!\")", () => mod.nameplate("ab!"), "");
  testCase("nameplate(\"ABÉCDZ\")", () => mod.nameplate("ABÉCDZ"), "CDZ");
  testCase("nameplate(\"XaXYZZ\")", () => mod.nameplate("XaXYZZ"), "XYZZ");
  testCase("nameplate(\"AAAAA\")", () => mod.nameplate("AAAAA"), "");
}
