function fairDoors(board, starts, doors) {
  const height = board.length;
  const width = board[0].length;
  function walk([row, col], closed) {
    let r = row;
    let c = col;
    let reward = board[r][c];
    function open(y, x) {
      return y < height && x < width && !closed.some(([a, b, v, w]) =>
        a === r && b === c && v === y && w === x,
      );
    }
    while (true) {
      const right = open(r, c + 1);
      const down = open(r + 1, c);
      if (!right && !down) {
        return reward;
      }
      if (right && (!down || board[r][c + 1] >= board[r + 1][c])) {
        c += 1;
      } else {
        r += 1;
      }
      reward += board[r][c];
    }
  }
  for (let first = 0; first < doors.length; first += 1) {
    for (let second = first + 1; second < doors.length; second += 1) {
      const closed = [doors[first], doors[second]];
      if (walk(starts[0], closed) === walk(starts[1], closed)) {
        return [first, second];
      }
    }
  }
  return [];
}
