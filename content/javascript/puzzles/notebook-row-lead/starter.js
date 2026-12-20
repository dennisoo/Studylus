function notebookIndex(rows) {
  const keys = rows.map((row, id) => ({
    id,
    lead: row.find(value => value !== 0) ?? 0,
    size: row.reduce((total, value) => total + Math.abs(value), 0)
  }));
  keys.sort((a, b) => a.lead - b.lead || a.size - b.size);
  return keys.map(key => key.id);
}
