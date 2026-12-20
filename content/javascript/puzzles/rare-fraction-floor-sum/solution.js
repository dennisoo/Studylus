function stairInk(first, last, width, gate) {
  if (first > last) return 0;
  function before(end) {
    const full = Math.floor(end / width);
    const rest = end % width;
    const fullAwards = (width - gate) * (full * (full - 1) / 2);
    return fullAwards + full * Math.max(0, rest - gate);
  }
  return before(last + 1) - before(first);
}
