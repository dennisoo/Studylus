function diagonalRounds(board, rounds, boxes) {
  if (!board.length || !board[0].length) return rounds.map(() => 0);
  const height = board.length;
  const width = board[0].length;
  const values = board.map((row) => row.slice());
  return rounds.map((edits, batch) => {
    const down = Array.from({ length: height }, () => Array(width).fill(0));
    const up = Array.from({ length: height }, () => Array(width).fill(0));
    for (const [r, c, s, t, delta] of edits) {
      const [top, start, bottom, end] = r <= s ? [r,c,s,t] : [s,t,r,c];
      const step = start <= end ? 1 : -1;
      const changes = step === 1 ? down : up;
      changes[top][start] += delta;
      if (bottom + 1 < height && end + step >= 0 && end + step < width) {
        changes[bottom + 1][end + step] -= delta;
      }
    }
    const [top, left, bottom, right] = boxes[batch];
    let score = 0;
    for (let row = 0; row < height; row += 1) {
      for (let col = 0; col < width; col += 1) {
        if (row > 0 && col > 0) down[row][col] += down[row - 1][col - 1];
        if (row > 0 && col + 1 < width) up[row][col] += up[row - 1][col + 1];
        values[row][col] += down[row][col] + up[row][col];
        if (row >= top && row <= bottom && col >= left && col <= right) {
          score += (row + col) % 2 === 0 ? values[row][col] : -values[row][col];
        }
      }
    }
    return score;
  });
}
