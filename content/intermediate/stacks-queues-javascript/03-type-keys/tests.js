function run(mod, testCase) {
  testCase('typeKeys(["a", "b", "undo", "c"])', () => mod.typeKeys(["a", "b", "undo", "c"]), "ac");
  testCase('typeKeys(["undo", "a"])', () => mod.typeKeys(["undo", "a"]), "a");
  testCase('typeKeys([])', () => mod.typeKeys([]), "");
  testCase('typeKeys(["a", "b", "c", "undo", "undo"])', () => mod.typeKeys(["a", "b", "c", "undo", "undo"]), "a");
  testCase('typeKeys(["a", "undo", "undo", "b"])', () => mod.typeKeys(["a", "undo", "undo", "b"]), "b");
}
