function blankEnds(rows) {
  return rows.map((row) => {
    const left = row[0] === ".";
    const right = row.at(-1) === ".";
    if (!left && !right) return "-";
    return left ? "L" : "R";
  });
}
