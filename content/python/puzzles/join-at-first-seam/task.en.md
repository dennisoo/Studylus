`join(a, b, mark)` takes two lists of integers and a marker. Return one joined list.

- Keep the start of `a` up to and including its first marker. If it has no marker, keep all of it.
- Then append the part of `b` after its last marker. If it has no marker, append all of it.
- Keep the order and duplicates in both retained parts. An empty list contributes nothing.

The code below gives wrong results for some inputs. Find the bug and fix it.
