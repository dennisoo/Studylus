function repairGap(levels, width) {
  const n = levels.length;
  const suffix = Array(n).fill(0);
  for (let i = n - 2; i >= 0; i--) {
    suffix[i] = Math.max(suffix[i + 1], Math.abs(levels[i] - levels[i + 1]));
  }
  let prefix = 0;
  let best = Infinity;
  for (let left = 0; left + width + 1 < n; left++) {
    const right = left + width + 1;
    const bridge = Math.abs(levels[left] - levels[right]);
    best = Math.min(best, Math.max(prefix, bridge, suffix[right]));
    prefix = Math.max(prefix, Math.abs(levels[left + 1] - levels[left]));
  }
  return best;
}
