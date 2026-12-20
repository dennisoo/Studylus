function capNotches(limit, block, initial) {
  function before(end,cap) {
    const cycles = Math.floor(end / cap);
    const rest = end % cap;
    return cycles * cap * (cap - 1) / 2 + rest * (rest - 1) / 2;
  }
  let total = 0;
  let cap = initial;
  for (let start = 0; start < limit; start += block) {
    const end = Math.min(start + block,limit);
    total += before(end,cap) - before(start,cap);
    cap += 1;
  }
  return total;
}
