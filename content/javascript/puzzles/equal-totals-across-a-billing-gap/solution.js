function equalBills(first, second) {
  const [baseA, unitA, capA] = first;
  const [baseB, unitB, capB] = second;
  let best = [];
  for (let a = 1; a <= capA; a += 1) {
    for (let b = a + 1; b <= capB; b += 1) {
      const gap = baseB + unitB * b - baseA - unitA * a;
      if (gap >= 0 && gap % a === 0) {
        const fee = gap / a;
        if (best.length === 0 || fee < best[0]) {
          best = [fee, a, b];
        }
      }
    }
  }
  return best;
}
