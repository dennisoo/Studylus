function washed(jars, moves) {
  const amounts = jars.slice();
  const arrivals = jars.map(() => 0);
  for (const [from, to, requested] of moves) {
    const moved = Math.min(requested, amounts[from]);
    amounts[from] -= moved;
    amounts[to] += moved;
    arrivals[to] += 1;
    if (arrivals[to] % 3 === 0) amounts[to] = 0;
  }
  return amounts;
}
