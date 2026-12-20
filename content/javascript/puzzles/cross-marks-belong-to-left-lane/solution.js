function crossOwners(board) {
  return board.map((line,row) => {
    let owners = "";
    for (let col = 0; col < line.length; col += 1) {
      const mark = line[col];
      if (mark === "." || (line[col - 1] !== mark && line[col + 1] !== mark) ||
          (board[row - 1]?.[col] !== mark && board[row + 1]?.[col] !== mark)) continue;
      let firstCol = col;
      let firstRow = row;
      while (line[firstCol - 1] === mark) firstCol -= 1;
      while (board[firstRow - 1]?.[col] === mark) firstRow -= 1;
      owners += col - firstCol <= row - firstRow ? "H" : "V";
    }
    return owners;
  }).filter(Boolean);
}
