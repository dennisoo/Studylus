function pairedCorners(board) {
  const height = board.length;
  const width = board[0]?.length ?? 0;
  const sums = Array.from({ length:height + 1 }, () => Array(width + 1).fill(0));
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      sums[y + 1][x + 1] = sums[y + 1][x] + sums[y][x + 1] - sums[y][x] + board[y][x];
    }
  }
  let total = 0;
  for (let top = 0; top < height; top += 1) {
    for (let bottom = top + 1; bottom < height; bottom += 1) {
      for (let left = 0; left < width; left += 1) {
        for (let right = left + 1; right < width; right += 1) {
          if (board[top][right] === board[bottom][left] &&
              (board[top][left] + board[bottom][right]) % 2 !== 0) {
            total += sums[bottom + 1][right + 1] - sums[top][right + 1] - sums[bottom + 1][left] + sums[top][left];
          }
        }
      }
    }
  }
  return total;
}
