function nearWallTiles(board) {
  let count = 0;
  const lastRow = board.length - 1;
  const lastCol = (board[0]?.length ?? 0) - 1;
  for (const [row,line] of board.entries()) {
    for (const [col,cell] of [...line].entries()) {
      if (cell !== "#") continue;
      const distances = [row,lastRow - row,col,lastCol - col];
      if (distances.filter((distance) => distance <= 1).length === 1 && distances.includes(1)) count += 1;
    }
  }
  return count;
}
