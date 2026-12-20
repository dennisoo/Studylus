function winningNotches(segments, first, second) {
  function misses(from,to,[period,residue]) {
    const before = Math.floor((from - 1 - residue) / period);
    const end = Math.floor((to - residue) / period);
    return end - before + Number(to % period === residue);
  }
  return segments.map(([from,to]) => misses(from,to,first) <= misses(from,to,second) ? 0 : 1);
}
