function shiftStamps(slots, reach) {
  const out = slots.slice();
  for (const [from,id] of slots.entries()) {
    if (id === 0) continue;
    for (let to = from + 1; to < slots.length && to - from <= reach; to += 1) {
      if (out[to] !== 0) continue;
      out[from] = 0;
      out[to] = id;
      break;
    }
  }
  return out;
}
