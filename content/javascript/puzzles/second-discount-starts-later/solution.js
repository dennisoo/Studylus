function stampBill(total, first, second, threshold) {
  function fee(count, spec) {
    const regular = Math.min(count, threshold);
    return regular * spec[2] + (count - regular) * spec[3];
  }
  let cheapest = Infinity;
  for (let a = 0; a <= first[1] && a * first[0] <= total; a += 1) {
    const rest = total - a * first[0];
    const b = rest / second[0];
    if (rest % second[0] === 0 && b <= second[1]) {
      cheapest = Math.min(cheapest, fee(a, first) + fee(b, second));
    }
  }
  return cheapest === Infinity ? -1 : cheapest;
}
