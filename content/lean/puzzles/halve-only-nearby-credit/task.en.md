`neighborCredit credits marked` returns the sum of adjusted credits. Halve a credit, rounding down, if either immediate neighbor's index is in `marked`. It is still halved only once when both neighbors are marked. Being marked does not halve a credit by itself. Ignore duplicate marks and indices outside the list. Indices start at zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
