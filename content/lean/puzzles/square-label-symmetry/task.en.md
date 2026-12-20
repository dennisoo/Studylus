`oneInk board` takes a board of color numbers. Return whether the square can agree with its half-turn when one ink color may be ignored.

- Return false unless the number of cells in every row equals the number of rows. The empty board is a square.
- Compare each cell to its opposite under a half-turn. Zero is blank: a pair containing a blank always agrees.
- You may choose one nonzero color for the whole board. Ignore every pair containing that color. All other pairs must agree.
- There are at most 25 rows and at most 25 cells per row.
