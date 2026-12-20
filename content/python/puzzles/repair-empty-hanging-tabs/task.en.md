`count_hanging_tabs(grid)` takes a grid with possibly unequal row lengths, written as rows separated by slashes. Each cell is T or a dot. Count T cells whose immediately lower cell exists and is a dot. A row can be empty, and a position beyond its end is missing, not blank. A T in the last row never counts.

The code below gives wrong results for some inputs. Find the bug and fix it.
