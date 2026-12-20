function currentBends(grid) {
  let high = 0;
  let low = 0;
  for (const [r, row] of grid.entries()) {
    for (const [c, level] of row.entries()) {
      const before = grid[r - 1]?.[c - 1];
      if (before === undefined || before === level) continue;
      let size = 1;
      while (grid[r + size]?.[c + size] === level) size++;
      const after = grid[r + size]?.[c + size];
      if (before < level && after < level) high += size;
      if (before > level && after > level) low += size;
    }
  }
  return [high, low];
}
