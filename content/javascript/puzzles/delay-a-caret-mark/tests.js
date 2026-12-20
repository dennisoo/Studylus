function run(mod, testCase) {
  testCase("quietVowels(\"^b^ae\")", () => mod.quietVowels("^b^ae"), "bae");
  testCase("quietVowels(\"e^bI\")", () => mod.quietVowels("e^bI"), "eb");
  testCase("quietVowels(\"^rhythm\")", () => mod.quietVowels("^rhythm"), "rhythm");
  testCase("quietVowels(\"\")", () => mod.quietVowels(""), "");
  testCase("quietVowels(\"^^A\")", () => mod.quietVowels("^^A"), "A");
  testCase("quietVowels(\"^aE\")", () => mod.quietVowels("^aE"), "E");
  testCase("quietVowels(\"a^b^^E\")", () => mod.quietVowels("a^b^^E"), "ab");
}
