`rim(board)` returns the greatest side length of a square frame on a board. Length is the distance between its corner cells, not the number of cells.

- Rows are separated by slashes. They have equal positive width. The empty string is an empty board.
- Corners must be four distinct cells. Sides follow rows and columns. Both top corners must be `a` and both bottom corners `b`, or the other way round. Ignore all other cells.
- There are at most 500 rows and 600 columns. Each row has at most 12 lowercase letters; other cells are dots. Return zero if no frame fits.

The code below gives wrong results for some inputs. Find the bug and fix it.
