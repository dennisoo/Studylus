function crateRoute(board, limit) {
  const cells = board.map((row) => [...row]);
  const directions = [[-1,0],[0,-1],[0,1],[1,0]];
  const width = board[0].length;
  const start = board.join("").indexOf("S");
  const goal = board.join("").indexOf("E");
  function walk() {
    const queue = [[start,0]];
    const seen = new Set([start]);
    for (let next = 0; next < queue.length; next += 1) {
      const [index,distance] = queue[next];
      if (index === goal) return distance;
      const row = Math.floor(index / width);
      const col = index % width;
      for (const [dy,dx] of directions) {
        const y = row + dy;
        const x = col + dx;
        const key = y * width + x;
        if (x >= 0 && x < width && ".SE".includes(cells[y]?.[x] ?? "!") && !seen.has(key)) {
          seen.add(key);
          queue.push([key,distance + 1]);
        }
      }
    }
    return Infinity;
  }
  let best = [Infinity];
  for (const [row,line] of board.entries()) {
    for (const [col,cell] of [...line].entries()) {
      if (cell !== "C") continue;
      const destinations = [];
      for (const [dy,dx] of directions) {
        for (let distance = 1; distance <= limit; distance += 1) {
          const y = row + dy * distance;
          const x = col + dx * distance;
          if (board[y]?.[x] !== ".") break;
          destinations.push([y,x]);
        }
      }
      destinations.sort((a,b) => a[0] - b[0] || a[1] - b[1]);
      cells[row][col] = ".";
      for (const [y,x] of destinations) {
        cells[y][x] = "C";
        const length = walk();
        if (length < best[0]) best = [length,row,col,y,x];
        cells[y][x] = ".";
      }
      cells[row][col] = "C";
    }
  }
  return best[0] === Infinity ? [] : best;
}
