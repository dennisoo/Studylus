function run(mod, testCase) {
  testCase("changeInitial(\"ant  apple bat bee cat\", \"z\")", () => mod.changeInitial("ant  apple bat bee cat", "z"), "ant  apple bat bee zat");
  testCase("changeInitial(\"ant bat axe bee\", \"z\")", () => mod.changeInitial("ant bat axe bee", "z"), "ant zat axe zee");
  testCase("changeInitial(\"   \", \"q\")", () => mod.changeInitial("   ", "q"), "   ");
  testCase("changeInitial(\"abc\", \"x\")", () => mod.changeInitial("abc", "x"), "xbc");
  testCase("changeInitial(\" ab ba ax  \", \"z\")", () => mod.changeInitial(" ab ba ax  ", "z"), " ab za ax  ");
  testCase("changeInitial(\"  a b a b  \", \"c\")", () => mod.changeInitial("  a b a b  ", "c"), "  a c a c  ");
  testCase("changeInitial(\"cat dog eel\", \"a\")", () => mod.changeInitial("cat dog eel", "a"), "cat dog ael");
}
