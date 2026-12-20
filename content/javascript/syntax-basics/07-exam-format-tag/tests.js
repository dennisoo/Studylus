function runProgram(program, testCase) {
  testCase("Ada, 42", () => program("Ada", "42"), "Ada: 42\n");
  testCase("Lin, 0", () => program("Lin", "0"), "Lin: 0\n");
}
