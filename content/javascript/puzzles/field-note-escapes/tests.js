function run(mod, testCase) {
  testCase("readNote(\"a\\\\~b\")", () => mod.readNote("a\\~b"), "a b");
  testCase("readNote(\"\")", () => mod.readNote(""), "");
  testCase("readNote(\"end\\\\\")", () => mod.readNote("end\\"), "end\\");
  testCase("readNote(\"\\\\x\")", () => mod.readNote("\\x"), "\\x");
  testCase("readNote(\"\\\\\\\\~\")", () => mod.readNote("\\\\~"), "\\~");
  testCase("readNote(\"\\\\~\\\\~\")", () => mod.readNote("\\~\\~"), "  ");
  testCase("readNote(\"🌱\\\\q\")", () => mod.readNote("🌱\\q"), "🌱\\q");
  testCase("readNote(\"plain\")", () => mod.readNote("plain"), "plain");
}
