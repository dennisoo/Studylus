function run(mod, testCase) {
  testCase("exchangeWord([0,2,1], [1,2,0], 4)", () => mod.exchangeWord([0,2,1], [1,2,0], 4), "1011");
  testCase("exchangeWord([1,0], [1,0], 3)", () => mod.exchangeWord([1,0], [1,0], 3), "-");
  testCase("exchangeWord([1,0], [1,0], 1)", () => mod.exchangeWord([1,0], [1,0], 1), "0");
  testCase("exchangeWord([0,1], [1,0], 4)", () => mod.exchangeWord([0,1], [1,0], 4), "0001");
  testCase("exchangeWord([1,0], [0,1], 4)", () => mod.exchangeWord([1,0], [0,1], 4), "0111");
  testCase("exchangeWord([1,0], [0,1], 0)", () => mod.exchangeWord([1,0], [0,1], 0), "-");
  testCase("exchangeWord([0,2,1], [2,0,1], 7)", () => mod.exchangeWord([0,2,1], [2,0,1], 7), "0101011");
  testCase("exchangeWord([0,0], [0,1], 2)", () => mod.exchangeWord([0,0], [0,1], 2), "-");
  testCase("exchangeWord([1,2,0], [0,2,1], 6)", () => mod.exchangeWord([1,2,0], [0,2,1], 6), "010011");
}
