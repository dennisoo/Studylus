function run(mod, testCase) {
  testCase("sumPrices([{ price: 4 }, { price: 6 }])", () => mod.sumPrices([{ price: 4 }, { price: 6 }]), 10);
  testCase("sumPrices([])", () => mod.sumPrices([]), 0);
  testCase("sumPrices([{ price: 15 }])", () => mod.sumPrices([{ price: 15 }]), 15);
}
