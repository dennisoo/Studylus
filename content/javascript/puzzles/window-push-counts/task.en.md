`doorBands(grid, width)` takes equal-length rows of dots and hashes and returns one count per possible door position.

- A door covers `width` consecutive columns across all rows. Count how many rows have at least one hash behind it. Several hashes in one row count only once.
- List counts from the leftmost to the rightmost position. Include both end positions.
- Width is a positive integer. An empty grid, empty rows or a door wider than the board gives an empty array. There are at most 100 rows and columns.

The code below gives wrong results for some inputs. Find the bug and fix it.
