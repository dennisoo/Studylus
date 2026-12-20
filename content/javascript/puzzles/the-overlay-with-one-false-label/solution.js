function falseOverlays(board, stencil) {
  let total = 0;
  let shape = stencil;
  for (let rotation = 0; rotation < 4; rotation += 1) {
    const cells = [];
    for (let row = 0; row < shape.length; row += 1) {
      for (let col = 0; col < shape[row].length; col += 1) {
        if (shape[row][col] !== "?") cells.push([row,col,shape[row][col]]);
      }
    }
    for (let top = 0; top + shape.length <= board.length; top += 1) {
      for (let left = 0; left + shape[0].length <= board[0].length; left += 1) {
        let errors = 0;
        for (const [row,col,letter] of cells) {
          if (board[top + row][left + col] !== letter) errors += 1;
          if (errors > 1) break;
        }
        if (errors === 1) total += 1;
      }
    }
    shape = [...shape[0]].map((letter, col) =>
      letter + shape.slice(1).map((row) => row[col]).join(""),
    ).map((row) => [...row].reverse().join(""));
  }
  return total;
}
