`move(row)` takes a shelf row and returns the number of moves that keep a book between the same two labels.

- Lowercase ASCII letters mark books; dots mark empty shelves. There are at most 60 shelves.
- Lift one book. Pick a shelf that was empty before lifting it. At each of the two positions, look left and right for the nearest remaining book, skipping empty shelves.
- Left labels must match, and right labels must match. A missing neighbor matches only another missing neighbor on the same side. Count position pairs, even for equal labels. No moves means zero.

The code below gives wrong results for some inputs. Find the bug and fix it.
