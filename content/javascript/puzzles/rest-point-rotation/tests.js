function run(mod, testCase) {
  testCase("freeStarts(\"aba\", [2,6,9])", () => mod.freeStarts("aba", [2,6,9]), [1,2]);
  testCase("freeStarts(\"aab\", [6,6,9])", () => mod.freeStarts("aab", [6,6,9]), [0,1,2]);
  testCase("freeStarts(\"\", [])", () => mod.freeStarts("", []), []);
  testCase("freeStarts(\"aaaa\", [4,7,0,7])", () => mod.freeStarts("aaaa", [4,7,0,7]), [1,3]);
  testCase("freeStarts(\"xy\", [0,0])", () => mod.freeStarts("xy", [0,0]), [0,1]);
  testCase("freeStarts(\"abacb\", [8,2,1,7,9])", () => mod.freeStarts("abacb", [8,2,1,7,9]), [3,4]);
  testCase("freeStarts(\"x\", [0])", () => mod.freeStarts("x", [0]), [0]);
}
