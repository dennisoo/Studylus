function lampPasses(count, passes) {
  const lamps = Array(count).fill(false);
  let previous = -3;
  for (const selected of passes) {
    if (Math.abs(previous - selected) <= 1) {
      previous = -3;
      continue;
    }
    for (let pos = Math.max(0,selected - 1); pos <= Math.min(count - 1,selected + 1); pos += 1) {
      lamps[pos] = !lamps[pos];
    }
    previous = selected;
  }
  return lamps;
}
