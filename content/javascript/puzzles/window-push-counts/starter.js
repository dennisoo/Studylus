function doorBands(grid, width) {
  const count = (grid[0]?.length ?? 0) - width + 1;
  if (count <= 0) return [];
  const answer = Array(count).fill(0);
  for (const row of grid) {
    let nearest = Infinity;
    for (let col = row.length - 1; col >= 0; col--) {
      if (row[col] === "#") nearest = col;
      if (col < count && nearest <= col + width) answer[col]++;
    }
  }
  return answer;
}
