function run(mod, testCase) {
  testCase("inkPrefix(\"a b a c\", [[\"a\", 1], [\"b\", 2], [\"c\", 1]])", () => mod.inkPrefix("a b a c", [["a", 1], ["b", 2], ["c", 1]]), 4);
  testCase("inkPrefix(\"   x\", [])", () => mod.inkPrefix("   x", []), 3);
  testCase("inkPrefix(\"\", [])", () => mod.inkPrefix("", []), 0);
  testCase("inkPrefix(\" a \", [[\"a\", 1]])", () => mod.inkPrefix(" a ", [["a", 1]]), 3);
  testCase("inkPrefix(\"ab a\", [[\"a\", 2], [\"b\", 0]])", () => mod.inkPrefix("ab a", [["a", 2], ["b", 0]]), 1);
  testCase("inkPrefix(\"xy z\", [[\"x\", 1], [\"y\", 1]])", () => mod.inkPrefix("xy z", [["x", 1], ["y", 1]]), 3);
  testCase("inkPrefix(\"aaa\", [[\"a\", 0]])", () => mod.inkPrefix("aaa", [["a", 0]]), 0);
}
