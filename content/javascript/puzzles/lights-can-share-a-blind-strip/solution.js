function blindStrip(board) {
  const width = board[0]?.length ?? 0;
  if (!width) return [];
  const previous = board.map(() => -1);
  let left = 0;
  let best = [];
  let length = 0;
  for (let right = 0; right < width; right += 1) {
    let owner = -1;
    let clash = false;
    for (let row = 0; row < board.length; row += 1) {
      if (board[row][right] !== "#") continue;
      if (owner >= 0) clash = true;
      owner = row;
    }
    if (clash) {
      left = right + 1;
      continue;
    }
    if (owner >= 0) {
      left = Math.max(left,previous[owner] + 1);
      previous[owner] = right;
    }
    if (right - left + 1 > length && previous.every((last) => last >= left)) {
      best = [left,right];
      length = right - left + 1;
    }
  }
  return best;
}
