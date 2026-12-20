function run(mod, testCase) {
  testCase("handover(\"11010\", \"10111\", 3)", () => mod.handover("11010", "10111", 3), [0,2]);
  testCase("handover(\"111\", \"111\", 3)", () => mod.handover("111", "111", 3), []);
  testCase("handover(\"010\", \"001\", 2)", () => mod.handover("010", "001", 2), [1,2]);
  testCase("handover(\"\", \"\", 2)", () => mod.handover("", "", 2), []);
  testCase("handover(\"10\", \"01\", 2)", () => mod.handover("10", "01", 2), [0,1]);
  testCase("handover(\"1100\", \"0011\", 4)", () => mod.handover("1100", "0011", 4), [0,2]);
  testCase("handover(\"011\", \"101\", 4)", () => mod.handover("011", "101", 4), []);
  testCase("handover(\"01011\", \"01100\", 2)", () => mod.handover("01011", "01100", 2), [1,2]);
}
