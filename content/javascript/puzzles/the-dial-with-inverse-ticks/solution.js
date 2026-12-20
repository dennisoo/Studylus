function bestDialStart(size, steps, marks, reversal) {
  const counts = Array(size).fill(0);
  let offset = 0;
  for (const [index,step] of steps.entries()) {
    offset = ((offset + (index < reversal ? step : -step)) % size + size) % size;
    counts[offset] += 1;
  }
  const scores = Array(size).fill(0);
  for (const mark of new Set(marks)) {
    for (let shift = 0; shift < size; shift += 1) scores[(mark - shift + size) % size] += counts[shift];
  }
  let best = 0;
  for (let start = 1; start < size; start += 1) if (scores[start] > scores[best]) best = start;
  return best;
}
