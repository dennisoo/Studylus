function orderedEdges(board) {
  const height = board.length;
  const width = board[0]?.length ?? 0;
  const h = board.map(() => Array(width + 1).fill(0));
  const v = Array.from({ length:height + 1 }, () => Array(width).fill(0));
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      h[y][x + 1] = h[y][x] + board[y][x];
      v[y + 1][x] = v[y][x] + board[y][x];
    }
  }
  for (let size = 3; size <= height && size <= width; size += 1) {
    for (let top = 0; top + size <= height; top += 1) {
      for (let left = 0; left + size <= width; left += 1) {
        const bottom = top + size - 1;
        const right = left + size - 1;
        const a = h[top][right] - h[top][left + 1];
        const b = v[bottom][right] - v[top + 1][right];
        const c = h[bottom][right] - h[bottom][left + 1];
        const d = v[bottom][left] - v[top + 1][left];
        if (a < b && b < c && c < d) return [size,top,left];
      }
    }
  }
  return [];
}
