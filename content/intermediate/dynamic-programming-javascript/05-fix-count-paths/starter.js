function countPaths(grid) {
  const rows = grid.length;
  const columns = grid[0].length;
  const table = Array.from({ length: rows }, () => new Array(columns).fill(1));
  for (let row = 1; row < rows; row++) {
    for (let column = 1; column < columns; column++) {
      if (grid[row][column] === 1) {
        table[row][column] = 0;
      } else {
        table[row][column] = table[row - 1][column] + table[row][column - 1];
      }
    }
  }
  return table[rows - 1][columns - 1];
}
