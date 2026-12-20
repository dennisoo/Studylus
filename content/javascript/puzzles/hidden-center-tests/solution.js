function centerWindows(board, sizes) {
  const height = board.length;
  const width = board[0]?.length ?? 0;
  const prefix = Array.from({ length:height + 1 }, () => Array(width + 1).fill(0));
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      prefix[y + 1][x + 1] = prefix[y][x + 1] + prefix[y + 1][x] - prefix[y][x] + board[y][x];
    }
  }
  function area(y,x,size) {
    return prefix[y + size][x + size] - prefix[y][x + size] - prefix[y + size][x] + prefix[y][x];
  }
  const known = new Map();
  return sizes.map((size) => {
    if (!known.has(size)) {
      let count = 0;
      for (let y = 0; y + size <= height; y += 1) {
        for (let x = 0; x + size <= width; x += 1) {
          if (area(y,x,size) === 3 * area(y + 1,x + 1,size - 2)) count += 1;
        }
      }
      known.set(size,count);
    }
    return known.get(size);
  });
}
