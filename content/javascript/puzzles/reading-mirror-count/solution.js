function mirrorTicks(start, step, width, center, count) {
  const norm = (v) => ((v % width) + width) % width;
  const seen = new Map();
  let dial = norm(start);
  let hits = 0;
  let tick = 0;
  while (tick < count && !seen.has(dial)) {
    seen.set(dial, [tick, hits]);
    if (dial === norm(2 * center - dial)) hits++;
    dial = norm(dial + step);
    tick++;
  }
  if (tick === count) return hits;
  const [priorTick, priorHits] = seen.get(dial);
  const length = tick - priorTick;
  const loops = Math.floor((count - tick) / length);
  hits += loops * (hits - priorHits);
  tick += loops * length;
  while (tick < count) {
    if (dial === norm(2 * center - dial)) hits++;
    dial = norm(dial + step);
    tick++;
  }
  return hits;
}
