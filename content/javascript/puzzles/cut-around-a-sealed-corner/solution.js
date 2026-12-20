function sealedCut(board, arm) {
  const dirs = [[-1,0],[0,1],[1,0],[0,-1]];
  const height = board.length;
  const width = board[0]?.length ?? 0;
  const cells = board.join("");
  let result = [];
  for (const [index,cell] of [...cells].entries()) {
    if (cell !== "#") continue;
    const row = Math.floor(index / width);
    const col = index % width;
    for (let direction = 0; direction < 4; direction += 1) {
      const [ay,ax] = dirs[direction];
      const [by,bx] = dirs[(direction + 1) % 4];
      if (board[row - ay]?.[col - ax] === "#" || board[row - by]?.[col - bx] === "#") continue;
      const removed = new Set([index]);
      for (let step = 1; step < arm; step += 1) {
        if (board[row + ay * step]?.[col + ax * step] !== "#" ||
            board[row + by * step]?.[col + bx * step] !== "#") break;
        removed.add((row + ay * step) * width + col + ax * step);
        removed.add((row + by * step) * width + col + bx * step);
      }
      if (removed.size !== 2 * arm - 1) continue;
      let largest = 0;
      for (const [start,mark] of [...cells].entries()) {
        if (mark !== "#" || removed.has(start)) continue;
        const queue = [start];
        removed.add(start);
        for (let cursor = 0; cursor < queue.length; cursor += 1) {
          const y = Math.floor(queue[cursor] / width);
          const x = queue[cursor] % width;
          for (const [dy,dx] of dirs) {
            const r = y + dy;
            const c = x + dx;
            const id = r * width + c;
            if (r >= 0 && r < height && board[r][c] === "#" && !removed.has(id)) {
              removed.add(id);
              queue.push(id);
            }
          }
        }
        if (queue.length > largest) largest = queue.length;
      }
      if (!result.length || largest > result[0]) result = [largest,row,col,direction];
    }
  }
  return result;
}
