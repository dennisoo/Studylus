`seamKinds(grid)` takes a rectangular grid of integers and returns how many different pairs of unequal labels touch along an edge.

- Count a label pair only once anywhere in the grid. A pair has no order.
- Count horizontal and vertical neighbors only. A diagonal contact or an outside edge is not a seam.
- The grid has at most 200 rows and columns. Labels are integers from -1,000,000 to 1,000,000. Empty grids, empty rows and single cells have no seams.

The code below gives wrong results for some inputs. Find the bug and fix it.
