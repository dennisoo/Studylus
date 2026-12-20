function run(mod, testCase) {
  testCase("badHeader([\"0\",\"124\",\"125\"])", () => mod.badHeader(["0","124","125"]), 2);
  testCase("badHeader([])", () => mod.badHeader([]), -1);
  testCase("badHeader([\"9\"])", () => mod.badHeader(["9"]), 0);
  testCase("badHeader([\"0\",\"00\",\"55\"])", () => mod.badHeader(["0","00","55"]), -1);
  testCase("badHeader([\"1230\"])", () => mod.badHeader(["1230"]), -1);
  testCase("badHeader([\"01234\"])", () => mod.badHeader(["01234"]), 0);
  testCase("badHeader([\"1230\",\"1230\",\"2006\"])", () => mod.badHeader(["1230","1230","2006"]), -1);
  testCase("badHeader([\"000\",\"19\",\"125\"])", () => mod.badHeader(["000","19","125"]), 1);
  testCase("badHeader([\"12347\"])", () => mod.badHeader(["12347"]), -1);
}
