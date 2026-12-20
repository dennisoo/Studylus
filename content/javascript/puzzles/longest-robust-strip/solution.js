function steadyStrip(top, bottom) {
  let start = 0;
  let lastForced = null;
  let olderEnd = -1;
  let best = 0;
  for (let i = 0; i < top.length; i++) {
    const want = String(i % 2);
    const a = top[i] === want;
    const b = bottom[i] === want;
    if (!a && !b) {
      start = i + 1;
      lastForced = null;
      olderEnd = -1;
      continue;
    }
    if (a !== b) {
      const row = a ? 0 : 1;
      if (lastForced && lastForced.row !== row) {
        start = Math.max(start, olderEnd + 1);
        olderEnd = lastForced.column;
      }
      lastForced = {row, column: i};
    }
    best = Math.max(best, i - start + 1);
  }
  return best;
}
