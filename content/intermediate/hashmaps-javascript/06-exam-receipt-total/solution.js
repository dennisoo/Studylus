function receiptTotal(prices, basket) {
  let total = 0;
  for (const name of basket) {
    total += prices.get(name) ?? 0;
  }
  return total;
}
