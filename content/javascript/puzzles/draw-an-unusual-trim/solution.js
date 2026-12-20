function chooseTrim(left, right, widths) {
  const error = (length, width) => {
    const off = length % width;
    return Math.min(off, width - off) ** 2;
  };
  let best = Infinity;
  let plan = -1;
  for (const [i, [a, b]] of widths.entries()) {
    const cost = error(left, a) + error(right, b);
    if (cost < best) {
      best = cost;
      plan = i;
    }
  }
  return plan;
}
