function run(mod, testCase) {
  testCase("commaVoices(\"aBc,,dEf,GH\")", () => mod.commaVoices("aBc,,dEf,GH"), ["ABC", "", "DEF", "gh"]);
  testCase("commaVoices(\", A1 ,\")", () => mod.commaVoices(", A1 ,"), ["", " a1 ", ""]);
  testCase("commaVoices(\"\")", () => mod.commaVoices(""), [""]);
  testCase("commaVoices(\"Mix,MiX\")", () => mod.commaVoices("Mix,MiX"), ["MIX", "mix"]);
  testCase("commaVoices(\",,\")", () => mod.commaVoices(",,"), ["", "", ""]);
  testCase("commaVoices(\"a, B ,4c,7De\")", () => mod.commaVoices("a, B ,4c,7De"), ["A", " b ", "4C", "7de"]);
  testCase("commaVoices(\" oNE 2 \")", () => mod.commaVoices(" oNE 2 "), [" ONE 2 "]);
}
