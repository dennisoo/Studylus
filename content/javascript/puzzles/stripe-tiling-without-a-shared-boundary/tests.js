function run(mod, testCase) {
  testCase("stripeArea([\"1110\", \"0000\", \"1111\"])", () => mod.stripeArea(["1110", "0000", "1111"]), 9);
  testCase("stripeArea([\"111\", \"111\"])", () => mod.stripeArea(["111", "111"]), 3);
  testCase("stripeArea([])", () => mod.stripeArea([]), 0);
  testCase("stripeArea([\"\", \"\"])", () => mod.stripeArea(["", ""]), 0);
  testCase("stripeArea([\"10001\"])", () => mod.stripeArea(["10001"]), 3);
  testCase("stripeArea([\"101\", \"010\", \"101\"])", () => mod.stripeArea(["101", "010", "101"]), 3);
  testCase("stripeArea([\"110\", \"100\", \"011\"])", () => mod.stripeArea(["110", "100", "011"]), 4);
}
