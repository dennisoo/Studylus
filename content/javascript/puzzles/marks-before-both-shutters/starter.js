function sharedOpens(limit, first, second) {
  function open(tick, shutter) {
    const [period,start,width] = shutter;
    return (tick + period + period - start) % period < width;
  }
  const cycle = first[0] * second[0];
  const tail = limit % cycle;
  let each = 0;
  let leftover = 0;
  for (let tick = 0; tick < cycle && tick < limit; tick += 1) {
    if (!open(tick,first) || !open(tick,second)) continue;
    if (!open(tick - 1,first) || !open(tick - 1,second)) {
      each += 1;
      if (tick < tail) leftover += 1;
    }
  }
  return Math.floor(limit / cycle) * each + leftover;
}
