Use `edgeGlass board` to mark a tile true if it is present and exactly one of its vertical neighbors is present. Neighbors are the cells at the same column immediately above and below. Explicit holes and positions that do not exist count as absent. Keep the shape of the ragged input, including a false result for every explicit hole. Ignore horizontal neighbors.

The code below gives wrong results for some inputs. Find the bug and fix it.
