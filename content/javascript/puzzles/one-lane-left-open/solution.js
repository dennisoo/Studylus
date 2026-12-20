function newLane(board) {
  const seen = new Set();
  for (const [row, line] of board.entries()) {
    const marked = [];
    for (let col = 0; col < line.length; col += 1) if (line[col] === "#") marked.push(col);
    const fresh = marked.filter((col) => !seen.has(col));
    if (marked.length >= 2 && fresh.length === 1) return [row, fresh[0]];
    for (const col of marked) seen.add(col);
  }
  return [];
}
