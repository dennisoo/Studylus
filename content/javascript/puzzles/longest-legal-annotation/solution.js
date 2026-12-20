function bookendSpan(text, count, blocked) {
  const barriers = new Set(blocked);
  let best = 0;
  let left = 0;
  const latest = new Map();
  const positions = new Map();
  for (let end = 0; end < text.length; end++) {
    if (end > 0 && barriers.has(text.slice(end - 1, end + 1))) {
      left = end;
      latest.clear();
      positions.clear();
    }
    const letter = text[end];
    latest.set(letter, end);
    if (!positions.has(letter)) {
      positions.set(letter, []);
    }
    const starts = positions.get(letter);
    starts.push(end);
    const ordered = [...latest.values()].sort((a, b) => b - a);
    if (ordered.length >= count) {
      const earliest = (ordered[count] ?? left - 1) + 1;
      const latestStart = ordered[count - 1];
      let lo = 0;
      let hi = starts.length;
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (starts[mid] < earliest) {
          lo = mid + 1;
        } else {
          hi = mid;
        }
      }
      if (starts[lo] <= latestStart) {
        best = Math.max(best, end - starts[lo] + 1);
      }
    }
  }
  return best;
}
