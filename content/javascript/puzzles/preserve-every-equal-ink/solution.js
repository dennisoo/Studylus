function inkPrice(strip, fees, locked) {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const fixed = new Set(locked);
  function sideCosts(start, end) {
    const savings = new Map();
    let total = 0;
    let required = null;
    for (let index = start; index < end; index += 1) {
      const letter = strip[index];
      if (fixed.has(index)) {
        if (required !== null && required !== letter) return [];
        required = letter;
      }
      total += fees[index];
      savings.set(letter, (savings.get(letter) ?? 0) + fees[index]);
    }
    return [...(required ?? letters)].map((letter) => [letter, total - (savings.get(letter) ?? 0)]);
  }
  let best = Infinity;
  for (let cut = 1; cut < strip.length; cut += 1) {
    const right = sideCosts(cut, strip.length).sort((a, b) => a[1] - b[1]);
    for (const [letter, cost] of sideCosts(0, cut)) {
      const other = right.find(([label]) => label !== letter);
      if (other) best = Math.min(best, cost + other[1]);
    }
  }
  return best === Infinity ? -1 : best;
}
