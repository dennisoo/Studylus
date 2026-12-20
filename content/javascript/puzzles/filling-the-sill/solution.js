function sillFill(board) {
  const source = board.map((row) => [...row]);
  const result = source.map((row) => row.slice());
  const corners = [[-1,-1],[-1,1],[1,-1],[1,1]];
  const sides = [[-1,0],[1,0],[0,-1],[0,1]];
  for (const [row,line] of source.entries()) {
    for (const [col,cell] of line.entries()) {
      if (cell !== ".") continue;
      const votes = new Map();
      for (const [dy,dx] of corners) {
        const letter = source[row + dy]?.[col + dx];
        if (letter && letter !== ".") votes.set(letter,(votes.get(letter) ?? 0) + 1);
      }
      const possible = [...votes].filter(([letter,count]) => count >= 2 &&
        sides.every(([dy,dx]) => source[row + dy]?.[col + dx] !== letter)).map(([letter]) => letter).sort();
      if (possible.length) result[row][col] = possible[0];
    }
  }
  return result.map((row) => row.join(""));
}
