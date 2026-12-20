function stampPairs(labels) {
  const marked = [];
  for (let i = 0; i + 1 < labels.length; i += 1) {
    const label = labels[i];
    const a = labels[i - 1];
    const b = labels[i + 2];
    if (label !== labels[i + 1] || label === a || label === b || (a !== undefined && a === b)) continue;
    marked.push(i,i + 1);
  }
  return marked;
}
