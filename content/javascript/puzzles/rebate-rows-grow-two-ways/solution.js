function rebateRows(first, last, rules) {
  const { ceil,floor,max,min } = Math;
  let total = 0;
  for (const [start,step,base,gain,cap] of rules) {
    if (start > last || cap === 0) continue;
    const startRow = start + step * max(0,ceil((first - start) / step));
    if (startRow > last) continue;
    const n = floor((last - startRow) / step) + 1;
    const minRow = gain >= 0 ? startRow : startRow + (n - 1) * step;
    const raw = base + gain * minRow;
    const delta = Math.abs(gain) * step;
    if (delta === 0) {
      total += n * min(cap,max(0,raw));
      continue;
    }
    const firstPositive = min(n,max(0,ceil((1 - raw) / delta)));
    const firstCapped = min(n,max(0,ceil((cap - raw) / delta)));
    if (firstCapped > firstPositive) {
      const firstValue = raw + firstPositive * delta;
      const lastValue = raw + (firstCapped - 1) * delta;
      total += (firstCapped - firstPositive) * (firstValue + lastValue) / 2;
    }
    total += (n - firstCapped) * cap;
  }
  return total;
}
