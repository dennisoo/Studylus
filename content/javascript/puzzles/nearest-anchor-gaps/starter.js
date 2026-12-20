function anchorLayouts(size, clues) {
  const legal = Array(size).fill(true);
  for (const [site, distance] of clues) {
    for (let i = 0; i < size; i++) {
      if (Math.abs(site - i) < distance) legal[i] = false;
    }
  }
  const forced = new Set();
  const paired = new Set();
  for (const [site, distance] of clues) {
    const ends = [...new Set([site - distance, site + distance])].filter(i => legal[i]);
    if (ends.length === 0) return 0;
    if (ends.length === 1) forced.add(ends[0]);
    else paired.add(ends[1]);
  }
  let skipped = 1;
  let painted = 0;
  for (let i = 0; i < size; i++) {
    const total = (skipped + painted) % 1009;
    if (!legal[i]) {
      skipped = total;
      painted = 0;
      continue;
    }
    const nextSkip = forced.has(i) ? 0 : paired.has(i) ? painted : total;
    skipped = nextSkip;
    painted = total;
  }
  return (skipped + painted) % 1009;
}
