function railRows(board) {
  return board.slice(0,-1).flatMap((line,row) => {
    for (let col = 0; col < line.length; col += 1) {
      if (line[col] === "+" && line[col - 1] !== "+" && board[row + 1][col] === "-") return [row];
    }
    return [];
  });
}
