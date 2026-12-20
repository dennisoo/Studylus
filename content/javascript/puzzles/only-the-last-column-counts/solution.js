function lastChanges(board, box) {
  const [top,left,bottom,right] = box;
  return board.slice(1).map((line,index) => {
    const row = index + 1;
    const eitherRow = row >= top && row - 1 <= bottom;
    for (let col = line.length - 1; col >= 0; col -= 1) {
      if (eitherRow && col >= left && col <= right) continue;
      if (line[col] !== board[index][col]) return col;
    }
    return -1;
  });
}
