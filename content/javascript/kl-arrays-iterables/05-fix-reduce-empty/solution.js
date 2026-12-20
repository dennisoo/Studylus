function sumPrices(items) {
  return items.reduce((acc, item) => acc + item.price, 0);
}
