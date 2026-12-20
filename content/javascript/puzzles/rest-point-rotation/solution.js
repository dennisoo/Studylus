function freeStarts(names, fees) {
  const scores = [];
  for (let start = 0; start < names.length; start++) {
    const seen = new Set();
    let paid = 0;
    for (let k = 0; k < names.length; k++) {
      const stop = (start + k) % names.length;
      if (seen.has(names[stop])) paid += fees[stop];
      seen.add(names[stop]);
    }
    scores.push(paid);
  }
  const best = Math.min(...scores);
  return scores.flatMap((score, i) => score === best ? [i] : []);
}
