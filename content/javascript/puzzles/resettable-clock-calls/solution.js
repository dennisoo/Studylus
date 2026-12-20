function clockCalls(log) {
  const deadlines = [];
  let clock = 0;
  for (const [kind, , value] of log) {
    deadlines.push(clock + value);
    if (kind === 0) clock = value;
  }
  const jumps = [];
  const nextEdit = new Map();
  const fired = [];
  for (let i = log.length - 1; i >= 0; i--) {
    const [kind, id, value] = log[i];
    if (kind === 0) {
      while (jumps.length && jumps[jumps.length - 1][0] <= value) jumps.pop();
      jumps.push([value, i]);
      continue;
    }
    if (kind === 1) {
      const due = deadlines[i];
      let low = 0;
      let high = jumps.length;
      while (low < high) {
        const mid = Math.floor((low + high) / 2);
        if (jumps[mid][0] >= due) low = mid + 1;
        else high = mid;
      }
      const before = nextEdit.get(id) ?? log.length;
      if (low && jumps[low - 1][1] < before) fired.push([jumps[low - 1][1], due, id]);
    }
    nextEdit.set(id, i);
  }
  fired.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  return fired.map(event => event[2]);
}
