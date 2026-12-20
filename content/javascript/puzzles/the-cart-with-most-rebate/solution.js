function cartRebates(lots, size, rebates) {
  const cheapest = new Map();
  let total = 0;
  for (const [supplier, count, rate] of lots) {
    const bundles = Math.floor(count / size);
    if (bundles === 0) {
      continue;
    }
    const price = rate * size;
    total += bundles * price;
    cheapest.set(supplier, Math.min(cheapest.get(supplier) ?? Infinity, price));
  }
  let paid = total;
  for (const [supplier, price] of cheapest) {
    paid -= Math.min(price, rebates[supplier] ?? 0);
  }
  return [total, paid];
}
