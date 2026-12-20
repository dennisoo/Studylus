function pairedPanes(grid, height, width) {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  if (height > rows || 2 * width > cols) return null;
  const rank = Math.floor((height * width - 1) / 2);
  let best = 0;
  for (let r = 0; r + height <= rows; r++) {
    const counts = Array(10).fill(0);
    const addCol = (c, sign) => {
      for (let y = r; y < r + height; y++) counts[grid[y][c]] += sign;
    };
    const scores = [];
    for (let c = 0; c < cols; c++) {
      addCol(c, 1);
      if (c >= width) addCol(c - width, -1);
      if (c + 1 < width) continue;
      let below = 0;
      const score = counts.findIndex(count => (below += count) > rank);
      scores.push(score);
      const left = scores.length - 1 - width;
      if (left >= 0) best = Math.max(best, Math.min(scores[left], score));
    }
  }
  return best;
}
