function springBlock(board) {
  let best = [];
  let most = -1;
  for (let row = 1; row < board.length - 1; row += 1) {
    for (let col = 1; col < board[row].length - 1; col += 1) {
      if (board[row][col] !== ".") continue;
      const neighbors = [board[row - 1][col],board[row + 1][col],board[row][col - 1],board[row][col + 1]];
      const count = neighbors.filter((cell) => cell === "#").length;
      if (count > most) {
        most = count;
        best = [row,col,4 - 2 * count];
      }
    }
  }
  return best;
}
