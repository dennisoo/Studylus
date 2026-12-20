function splitMarks(spans, points) {
  const rows = new Map();
  for (const [index, [row, a, b]] of spans.entries()) {
    if (!rows.has(row)) rows.set(row, Array.from({length: 101}, () => []));
    const line = rows.get(row);
    for (let col = Math.min(a, b); col <= Math.max(a, b); col++) {
      const choices = line[col + 50];
      if (choices.length < 2) choices.push(index);
    }
  }
  return points.map(([row, col]) => {
    const line = rows.get(row);
    if (!line) return false;
    const left = line[col + 50];
    const right = line[col + 51];
    if (!left.length || !right.length) return false;
    return left[0] !== right[0] || left.length === 2 || right.length === 2;
  });
}
