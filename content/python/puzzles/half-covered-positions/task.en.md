`half_covered_positions(grid)` takes a rectangular grid of dots and hash signs, with slashes between rows. Return the zero-based, row-major indices of dots that have exactly one hash sign among their immediate left and right neighbors and exactly one among their immediate upper and lower neighbors. Off-grid positions are not marks. Return indices in increasing order. An empty grid gives an empty list.

The code below gives wrong results for some inputs. Find the bug and fix it.
