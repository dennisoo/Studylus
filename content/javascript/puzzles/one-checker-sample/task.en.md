For a rectangular integer grid, `tileMate(grid, row, col, flip)` returns a partner value as a one-item array, or an empty array if either cell is absent.

- Start two-by-two tiles at even row and column indices, beginning at zero. A last tile can be incomplete.
- Within the same tile, `"row"` switches to the other row, `"col"` to the other column, and `"both"` switches both. These are the only modes.
- Row and column inputs are integers; negative positions are outside. Repeated values remain valid.
