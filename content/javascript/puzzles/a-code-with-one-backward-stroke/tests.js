function run(mod, testCase) {
  testCase("singleStroke([\"001\", \"111\", \"011\", \"011\"], \"001\", 1)", () => mod.singleStroke(["001", "111", "011", "011"], "001", 1), 2);
  testCase("singleStroke([\"1\", \"0\"], \"0\", 1)", () => mod.singleStroke(["1", "0"], "0", 1), -1);
  testCase("singleStroke([], \"01\", 0)", () => mod.singleStroke([], "01", 0), -1);
  testCase("singleStroke([\"11\", \"10\", \"110\"], \"00\", 0)", () => mod.singleStroke(["11", "10", "110"], "00", 0), 1);
  testCase("singleStroke([\"10\", \"0\", \"1\"], \"1\", 0)", () => mod.singleStroke(["10", "0", "1"], "1", 0), 1);
  testCase("singleStroke([\"\"], \"\", 0)", () => mod.singleStroke([""], "", 0), -1);
}
