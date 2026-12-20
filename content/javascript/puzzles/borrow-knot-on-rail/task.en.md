`missingRail(grid)` takes a rectangular grid and returns the arrow that can replace its question mark.

- Rows have at most 30 characters, and there are at most 30 rows. U, R, D and L point one cell up, right, down and left. A dot has no arrow. There is at most one question mark.
- A replacement is valid if every arrow, including the replacement, points to an arrow cell, and every arrow cell is pointed to exactly once.
- Return one letter. If no letter works or the grid has no question mark, return an empty string.
