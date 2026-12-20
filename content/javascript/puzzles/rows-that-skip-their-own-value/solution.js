function skipOwnRows(rows) {
  const indices = [...rows.keys()].sort((a,b) => rows[b][2] - rows[a][2] || a - b);
  const kept = [];
  let prior = null;
  for (const index of indices) {
    const [input,output] = rows[index];
    if (input !== prior) {
      kept.push(index);
      prior = output;
    }
  }
  return kept;
}
