function makeGrid(rows, cols, fill) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    grid.push(new Array(cols).fill(fill));
  }
  return grid;
}
