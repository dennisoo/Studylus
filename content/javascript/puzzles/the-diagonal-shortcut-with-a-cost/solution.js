function gateRoute(board, gates, fee) {
  const rows = board.length;
  const cols = board[0].length;
  const tags = new Set(gates.map(([y,x]) => y * cols + x));
  if (board[0][0] === -1 || board.at(-1).at(-1) === -1) return -1;
  const costs = board.map((row) => row.map(() => [Infinity,Infinity]));
  costs[0][0][0] = 0;
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      if ((x === 0 && y === 0) || board[y][x] < 0) continue;
      const toll = board[y][x];
      for (const state of [0,1]) {
        costs[y][x][state] = toll + Math.min(costs[y - 1]?.[x]?.[state] ?? Infinity,
          costs[y]?.[x - 1]?.[state] ?? Infinity);
      }
      if (y && x && tags.has(y * cols + x)) {
        costs[y][x][1] = Math.min(costs[y][x][1],costs[y - 1][x - 1][0] + toll + fee);
      }
    }
  }
  const answer = Math.min(...costs.at(-1).at(-1));
  return answer === Infinity ? -1 : answer;
}
