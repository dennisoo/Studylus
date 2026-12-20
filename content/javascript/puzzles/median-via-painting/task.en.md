`pairedPanes(grid, height, width)` takes a rectangular score grid and a pane size. Return the best pair score, or null if no pair fits.

- Each pane covers exactly `height` rows and `width` columns. Place both on the same rows, side by side, without a gap or overlap.
- A pane scores its lower median: sort all its values, keeping duplicates. Take the middle value, or the smaller middle value for an even count.
- The pair earns the smaller pane score. Ties give the same number.
- Pane dimensions are integers from 1 to 100. The grid can be empty and is at most 100 by 100. Cells hold integers 0–9.
