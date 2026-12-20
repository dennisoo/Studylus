function palletStop(limit, start, moves, rounds) {
  if (rounds === 0) return start;
  const clip = x => Math.max(0, Math.min(limit, x));
  let low = 0;
  let high = limit;
  let shift = 0;
  for (const move of moves) {
    low = clip(low + move);
    high = clip(high + move);
    shift += move;
  }
  const block = x => Math.max(low, Math.min(high, x));
  return block(block(start + shift) + (rounds - 1) * shift);
}
