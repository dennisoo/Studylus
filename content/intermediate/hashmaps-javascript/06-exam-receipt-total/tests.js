function run(mod, testCase) {
  const prices = new Map([["tea", 250], ["cake", 400]]);
  testCase('receiptTotal(new Map([["tea", 250], ["cake", 400]]), ["tea", "cake", "tea"])', () => mod.receiptTotal(prices, ["tea", "cake", "tea"]), 900);
  testCase('receiptTotal(new Map([["tea", 250], ["cake", 400]]), ["tea", "water"])', () => mod.receiptTotal(prices, ["tea", "water"]), 250);
  testCase('receiptTotal(new Map([["tea", 250], ["cake", 400]]), [])', () => mod.receiptTotal(prices, []), 0);
  testCase('receiptTotal(new Map([["tea", 250], ["cake", 400]]), ["water"])', () => mod.receiptTotal(prices, ["water"]), 0);
  testCase('receiptTotal(new Map(), ["tea"])', () => mod.receiptTotal(new Map(), ["tea"]), 0);
}
