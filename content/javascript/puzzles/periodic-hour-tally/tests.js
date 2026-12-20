function run(mod, testCase) {
  testCase("openHours(0, 30, [true,false,false,false,false,false,false], 22, 2)", () => mod.openHours(0, 30, [true,false,false,false,false,false,false], 22, 2), 4);
  testCase("openHours(22, 26, [true,false,false,false,false,false,false], 22, 2)", () => mod.openHours(22, 26, [true,false,false,false,false,false,false], 22, 2), 2);
  testCase("openHours(5, 8, [true,true,true,true,true,true,true], 4, 6)", () => mod.openHours(5, 8, [true,true,true,true,true,true,true], 4, 6), 1);
  testCase("openHours(2, 2, [true,true,true,true,true,true,true], 0, 3)", () => mod.openHours(2, 2, [true,true,true,true,true,true,true], 0, 3), 0);
  testCase("openHours(8, 2, [true,true,true,true,true,true,true], 0, 3)", () => mod.openHours(8, 2, [true,true,true,true,true,true,true], 0, 3), 0);
  testCase("openHours(0, 500, [true,true,true,true,true,true,true], 3, 3)", () => mod.openHours(0, 500, [true,true,true,true,true,true,true], 3, 3), 0);
  testCase("openHours(0, 336, [false,true,false,false,false,false,true], 8, 10)", () => mod.openHours(0, 336, [false,true,false,false,false,false,true], 8, 10), 8);
  testCase("openHours(0, 1000000000, [false,false,false,false,false,false,false], 7, 10)", () => mod.openHours(0, 1000000000, [false,false,false,false,false,false,false], 7, 10), 0);
}
