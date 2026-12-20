function run(mod, testCase) {
  testCase("markSecondRise(\"abac  abc zyx\")", () => mod.markSecondRise("abac  abc zyx"), "aba^c  ab^c zyx");
  testCase("markSecondRise(\"ab ba axby\")", () => mod.markSecondRise("ab ba axby"), "ab ba axb^y");
  testCase("markSecondRise(\"\")", () => mod.markSecondRise(""), "");
  testCase("markSecondRise(\"  \")", () => mod.markSecondRise("  "), "  ");
  testCase("markSecondRise(\"abcde\")", () => mod.markSecondRise("abcde"), "ab^cde");
  testCase("markSecondRise(\"ab ac ad\")", () => mod.markSecondRise("ab ac ad"), "ab ac ad");
  testCase("markSecondRise(\"aabcca pyqz \")", () => mod.markSecondRise("aabcca pyqz "), "aab^cca pyq^z ");
}
