function windowMarks(board, mask) {
  const votes = Array.from({ length: 3 }, () => [0,0,0]);
  for (let top = 0; top < 2; top += 1) {
    for (let left = 0; left < 2; left += 1) {
      for (let dy = 0; dy < 2; dy += 1) {
        for (let dx = 0; dx < 2; dx += 1) {
          if (mask[dy][dx] === "#") votes[top + dy][left + dx] += 1;
        }
      }
    }
  }
  return votes.flatMap((line,row) => line.flatMap((count,col) =>
    count === 2 && board[row][col] === "#" ? [[row,col]] : [],
  ));
}
