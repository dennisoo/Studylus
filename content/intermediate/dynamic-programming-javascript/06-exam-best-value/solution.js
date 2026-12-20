function bestValue(items, capacity) {
  const best = [new Array(capacity + 1).fill(0)];
  for (const [weight, value] of items) {
    const before = best.at(-1);
    const row = [];
    for (let room = 0; room <= capacity; room++) {
      if (weight <= room) {
        row.push(Math.max(before[room], before[room - weight] + value));
      } else {
        row.push(before[room]);
      }
    }
    best.push(row);
  }
  return best.at(-1)[capacity];
}
