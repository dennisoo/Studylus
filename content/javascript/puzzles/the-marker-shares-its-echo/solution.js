function mirrorEcho(board, r, c) {
  const cells = board.map((row) => [...row]);
  const x = board[0].length - 1 - c;
  const y = board.length - 1 - r;
  const row = cells[r][x] === "." ? r : y;
  if (cells[row][x] === ".") cells[row][x] = cells[r][c];
  return cells.map((line) => line.join(""));
}
