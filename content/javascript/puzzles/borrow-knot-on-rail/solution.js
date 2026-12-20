function missingRail(grid) {
  const dirs = [["U", -1, 0], ["R", 0, 1], ["D", 1, 0], ["L", 0, -1]];
  const flow = grid.map(row => Array(row.length).fill(0));
  let missing = null;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      const ch = grid[r][c];
      if (ch === "?") missing = [r, c];
      if (ch === "?" || ch === ".") continue;
      const [, dy, dx] = dirs.find(([name]) => name === ch);
      const target = grid[r + dy]?.[c + dx];
      if (!target || target === ".") return "";
      if (++flow[r + dy][c + dx] > 1) return "";
    }
  }
  if (!missing) return "";
  const [y, x] = missing;
  const move = dirs.find(([, dy, dx]) => {
    const ch = grid[y + dy]?.[x + dx];
    return ch && ch !== "." && flow[y + dy][x + dx] === 0;
  });
  return move?.[0] ?? "";
}
