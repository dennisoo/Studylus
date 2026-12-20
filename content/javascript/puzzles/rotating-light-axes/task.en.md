On a rectangular board, `elbowLights(shape, cell, turn, reach)` returns the lit coordinates as row-column pairs, ordered by row then column.

- `shape` gives row and column counts from 1 to 50. The zero-based source cell is valid.
- The source is lit. Light also goes straight in two directions: up and right for turn 0, right and down for 1, down and left for 2, left and up for 3.
- Both arms reach at most `reach` cells from the source. It is an integer from 0 to 50. Ignore points outside the board.
