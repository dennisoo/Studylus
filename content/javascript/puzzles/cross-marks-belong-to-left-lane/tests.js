function run(mod, testCase) {
  testCase("crossOwners([\"aa\", \"aa\"])", () => mod.crossOwners(["aa", "aa"]), ["HV", "HH"]);
  testCase("crossOwners([\".x.\", \"xxx\", \".x.\"])", () => mod.crossOwners([".x.", "xxx", ".x."]), ["H"]);
  testCase("crossOwners([])", () => mod.crossOwners([]), []);
  testCase("crossOwners([\"aaa\"])", () => mod.crossOwners(["aaa"]), []);
  testCase("crossOwners([\"a.\", \"aa\", \"a.\"])", () => mod.crossOwners(["a.", "aa", "a."]), ["H"]);
  testCase("crossOwners([\"aaa\", \"aaa\"])", () => mod.crossOwners(["aaa", "aaa"]), ["HVV", "HHV"]);
  testCase("crossOwners([\"ab\", \"cd\"])", () => mod.crossOwners(["ab", "cd"]), []);
}
