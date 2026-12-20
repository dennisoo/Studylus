function slopeSeams(board) {
  return board.map((line,row) => {
    if (row === 0 || row + 1 === board.length) return -1;
    for (let col = 2; col + 1 < line.length; col += 1) {
      const rise = line[col - 1] - board[row - 1][col - 2];
      const fall = board[row + 1][col + 1] - line[col];
      if (rise * fall < 0) return col;
    }
    return -1;
  });
}
