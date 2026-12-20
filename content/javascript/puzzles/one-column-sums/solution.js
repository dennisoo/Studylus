function edgeColumn(rows, offset) {
  let sum = 0;
  for (const [i, row] of rows.entries()) {
    sum += row.at(i % 2 === 0 ? offset : -1 - offset) ?? 0;
  }
  return sum;
}
