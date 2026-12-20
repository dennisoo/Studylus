`glow(rows)` returns the number of open cells lit from exactly one end of their column on a rectangular board.

- A lamp shines inward from both the top and the bottom of every column. A dot is open; a hash blocks light and is never lit.
- A lamp lights every open cell before the first hash in its path. Two lamps reaching the same cell do not count as one.
- No cells means zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
