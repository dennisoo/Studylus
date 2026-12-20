function readyTime(shape, need, events) {
  if (need === 0 || shape.includes(0)) return 0;
  const counts = shape.map(size => Array(size).fill(0));
  const bins = shape.map(size => [size, ...Array(need).fill(0)]);
  const low = [0, 0];
  for (const [axis, index, time] of events.toSorted((a, b) => a[2] - b[2])) {
    if (index < 0 || index >= shape[axis]) continue;
    const before = counts[axis][index];
    if (before === need) continue;
    counts[axis][index]++;
    bins[axis][before]--;
    bins[axis][before + 1]++;
    while (low[axis] < need && bins[axis][low[axis]] === 0) low[axis]++;
    if (low[0] + low[1] >= need) return time;
  }
  return -1;
}
