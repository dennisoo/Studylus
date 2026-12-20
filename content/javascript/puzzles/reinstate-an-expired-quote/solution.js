function restoreQuotes(slots, events) {
  const values = slots.slice();
  const saved = [];
  const restored = [];
  for (const [kind,value] of events) {
    if (kind === 0) {
      if (values[value] >= 0) {
        saved.push([value,values[value]]);
        values[value] = -1;
      }
    } else if (kind === 1) {
      const match = saved.findLastIndex(([slot,price]) => values[slot] < 0 && price <= value);
      if (match < 0) restored.push(-1);
      else {
        const [[slot,price]] = saved.splice(match,1);
        values[slot] = price;
        restored.push(price);
      }
    } else {
      const gap = values.indexOf(-1);
      if (gap >= 0) values[gap] = value;
    }
  }
  return [restored,values];
}
