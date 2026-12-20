function topStripe(board) {
  const result = [];
  for (let col = 0; col < (board[0]?.length ?? 0); col += 1) {
    let first = ".";
    let recorded = "-";
    for (const row of board) {
      const letter = row[col];
      if (letter === ".") continue;
      if (first === ".") first = letter;
      else if (first !== letter) {
        recorded = first;
        break;
      }
    }
    result.push(recorded);
  }
  return result;
}
