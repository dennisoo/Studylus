function stripeArea(board) {
  let best = 0;
  const width = board[0]?.length ?? 0;
  const runs = board.map(() => 0);
  for (let col = width - 1; col >= 0; col -= 1) {
    const stack = [];
    for (let row = 0; row <= board.length; row += 1) {
      const stop = row === board.length;
      const same = row > 0 && !stop && board[row][col] === board[row - 1][col];
      if (stop || same) {
        for (const [width, start] of stack) best = Math.max(best, width * (row - start));
        stack.length = 0;
      }
      if (stop) break;
      runs[row] = board[row][col] === board[row][col + 1] ? runs[row] + 1 : 1;
      let start = row;
      while (stack.length && stack.at(-1)[0] >= runs[row]) {
        const [width, index] = stack.pop();
        best = Math.max(best, width * (row - index));
        start = index;
      }
      stack.push([runs[row], start]);
    }
  }
  return best;
}
