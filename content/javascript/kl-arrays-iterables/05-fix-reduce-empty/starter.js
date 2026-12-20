function sumPrices(items) {
  return items.map((item) => item.price).reduce((acc, p) => acc + p);
}
