function fenceOutline(grid) {
  let length = 0;
  let corners = 0;
  const used = (r, c) => grid[r]?.[c] === "#";
  for (const [r, row] of grid.entries()) {
    for (const [c, ch] of [...row].entries()) {
      if (ch === "#") {
        length += 4 - 2 * Number(used(r - 1, c)) - 2 * Number(used(r, c - 1));
      }
      const block = [used(r, c), used(r - 1, c), used(r, c - 1), used(r - 1, c - 1)];
      if (block.filter(Boolean).length === 3) corners++;
    }
  }
  return [length, corners];
}
