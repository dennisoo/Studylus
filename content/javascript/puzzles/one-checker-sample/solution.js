function tileMate(grid, row, col, flip) {
  if (grid[row]?.[col] === undefined) return [];
  const mate = index => index % 2 === 0 ? index + 1 : index - 1;
  const targetRow = flip === "col" ? row : mate(row);
  const targetCol = flip === "row" ? col : mate(col);
  const value = grid[targetRow]?.[targetCol];
  return value === undefined ? [] : [value];
}
