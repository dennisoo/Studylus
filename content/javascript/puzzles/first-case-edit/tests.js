function run(mod, testCase) {
  testCase("slashCaps(\"/12abc//-xy\")", () => mod.slashCaps("/12abc//-xy"), "/12Abc//-Xy");
  testCase("slashCaps(\"\")", () => mod.slashCaps(""), "");
  testCase("slashCaps(\"abc\")", () => mod.slashCaps("abc"), "abc");
  testCase("slashCaps(\"/\")", () => mod.slashCaps("/"), "/");
  testCase("slashCaps(\"/Xy\")", () => mod.slashCaps("/Xy"), "/Xy");
  testCase("slashCaps(\"x//??\")", () => mod.slashCaps("x//??"), "x//??");
  testCase("slashCaps(\"/a.b/c\")", () => mod.slashCaps("/a.b/c"), "/A.b/C");
}
