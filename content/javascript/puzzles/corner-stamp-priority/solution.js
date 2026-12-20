function cornerClaims(board) {
  const last = board.length - 1;
  const edge = board[0].length - 1;
  const corners = [[0,0],[0,edge],[last,edge],[last,0]];
  const claimed = new Set();
  return corners.map(([row,col]) => {
    if (board[row][col] !== "#") return 0;
    let count = 0;
    for (const [r,c] of [[row - 1,col],[row + 1,col],[row,col - 1],[row,col + 1]]) {
      const key = r * (edge + 1) + c;
      if (board[r]?.[c] === "." && !claimed.has(key)) {
        claimed.add(key);
        count += 1;
      }
    }
    return count;
  });
}
