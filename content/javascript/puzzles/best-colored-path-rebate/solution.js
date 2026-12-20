function claimFare(size, routes) {
  const exits = Array.from({length: size}, () => []);
  for (const [a, b, color, fare] of routes) exits[a].push([b, color, fare]);
  const best = Array(size).fill(Infinity);
  best[size - 1] = 0;
  for (let stop = size - 2; stop >= 0; stop--) {
    for (const [v, outer, first] of exits[stop]) {
      best[stop] = Math.min(best[stop], first + best[v]);
      for (const [w, inner, middle] of exits[v]) {
        if (inner === outer) continue;
        for (const [end, color, last] of exits[w]) {
          if (color !== outer) continue;
          const cost = Math.max(first, last) + middle + best[end];
          best[stop] = Math.min(best[stop], cost);
        }
      }
    }
  }
  return best[0] === Infinity ? -1 : best[0];
}
