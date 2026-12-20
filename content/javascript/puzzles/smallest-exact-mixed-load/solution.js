function mixedLoadPrice(target, first, second, waste) {
  let [small,priceSmall] = first;
  let [large,priceLarge] = second;
  if (priceSmall * large > priceLarge * small) {
    [small,large] = [large,small];
    [priceSmall,priceLarge] = [priceLarge,priceSmall];
  }
  let best = Infinity;
  for (let expensive = 0; expensive < small && expensive <= Math.ceil(target / large); expensive += 1) {
    const cheap = Math.max(0,Math.ceil((target - expensive * large) / small));
    const over = cheap * small + expensive * large - target;
    best = Math.min(best,cheap * priceSmall + expensive * priceLarge + over * waste);
  }
  return best;
}
