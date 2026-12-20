function run(mod, testCase) {
  testCase("maxProfit([7, 1, 5, 3, 6, 4])", () => mod.maxProfit([7, 1, 5, 3, 6, 4]), 5);
  testCase("maxProfit([7, 6, 4, 3, 1])", () => mod.maxProfit([7, 6, 4, 3, 1]), 0);
  testCase("maxProfit([])", () => mod.maxProfit([]), 0);
}
function grow(mod, size) {
  const arr = [];
  for (let i = 0; i < size; i++) arr.push((i * 7) % 50);
  return mod.maxProfit(arr);
}
