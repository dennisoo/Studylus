function seamKinds(grid) {
  const pairs = new Set();
  const add = (a, b) => {
    if (a !== b) pairs.add([Math.min(a, b), Math.max(a, b)].join(":"));
  };
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (c > 0) add(grid[r][c], grid[r][c - 1]);
      if (r > 0) add(grid[r][c], grid[r - 1][c]);
    }
  }
  return pairs.size;
}
