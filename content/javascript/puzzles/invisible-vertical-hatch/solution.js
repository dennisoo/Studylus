function hatchColumns(board) {
  const result = [];
  for (let col = 0; col < (board[0]?.length ?? 0); col += 1) {
    const row = board.findIndex((line) => line[col] === "#");
    if (row >= 0 && board[row + 1]?.[col] === "." && board[row + 2]?.[col] === "." &&
        board[row + 3]?.[col] !== ".") result.push(col);
  }
  return result;
}
