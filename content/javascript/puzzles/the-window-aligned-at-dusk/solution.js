function duskWindow(board, stencil) {
  if (!board.length) return [];
  let best = [];
  for (let row = 0; row + stencil.length <= board.length; row += 1) {
    for (let col = 0; col + stencil[0].length <= board[0].length; col += 1) {
      let optional = 0;
      let valid = true;
      for (const [dr, line] of stencil.entries()) {
        for (const [dc, label] of [...line].entries()) {
          if (label === ".") continue;
          const lower = label.toLowerCase();
          if (label === lower && board[row + dr][col + dc] !== label) valid = false;
          if (label !== lower && board[row + dr][col + dc] === lower) optional += 1;
        }
      }
      if (valid && optional === 1 && (!best.length || row + col < best[0] + best[1])) best = [row,col];
    }
  }
  return best;
}
