function regrips(reach, moves) {
  const result = [];
  let mark = 0;
  for (const [i, move] of moves.entries()) {
    if (Math.abs(mark + move) > reach) {
      result.push(i);
      mark = 0;
    }
    mark += move;
  }
  return result;
}
