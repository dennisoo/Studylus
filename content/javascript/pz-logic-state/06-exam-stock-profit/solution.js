function maxProfit(prices) {
  if (prices.length === 0) return 0;
  let minPrice = prices[0];
  let best = 0;
  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else if (price - minPrice > best) {
      best = price - minPrice;
    }
  }
  return best;
}
