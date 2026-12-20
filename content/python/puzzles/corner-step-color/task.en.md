`edges(height, width, row, col)` returns how many different pairs of board edges could be the two closest to a cell.

- The board dimensions are positive. Row and column start at zero and name a cell on the board.
- Distance counts steps to the nearest cell on that edge. Top, bottom, left and right are separate edges, even on a one-cell board.
- Keep a pair if neither chosen edge is farther away than any unchosen edge. Order inside a pair does not matter.
