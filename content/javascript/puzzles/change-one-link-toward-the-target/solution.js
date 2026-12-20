function targetLinks(next, start, target, steps) {
  const result = [];
  for (let station = 0; station < next.length; station += 1) {
    for (let candidate = 0; candidate < next.length; candidate += 1) {
      if (next[station] === candidate) continue;
      let at = start;
      let distance = 0;
      let changed = false;
      const seen = new Set();
      while (at >= 0 && at !== target && distance < steps && !seen.has(at)) {
        seen.add(at);
        changed ||= at === station;
        at = at === station ? candidate : next[at];
        distance += 1;
      }
      if (distance === steps && at === target && changed) result.push([station,candidate]);
    }
  }
  return result;
}
