function cornerSpots(board) {
  const width = board[0].length;
  const top = [];
  const bottom = [];
  let a = 0;
  let b = 0;
  for (let col = 0; col < width; col += 1) {
    a += board[0][col];
    top.push(a);
    const right = width - 1 - col;
    b += board.at(-1)[right];
    bottom[right] = b;
  }
  const down = [];
  const up = [];
  for (let col = 0; col < width; col += 1) {
    const total = board.reduce((sum,row) => sum + row[col],0);
    down.push(total + top[col] - board[0][col]);
    up.push(total + bottom[col] - board.at(-1)[col]);
  }
  let best = [];
  let reach = Infinity;
  for (let a = 0; a < width; a += 1) {
    for (let b = a + 1; b < width; b += 1) {
      if (down[a] === up[b] && a - b < reach) {
        best = [a,b];
        reach = a - b;
      }
    }
  }
  return best;
}
