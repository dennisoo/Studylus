`cuts(board)` counts choices of three cuts that give equal totals in opposite corners. Rows are slash-separated strings of digits, with equal positive width. The empty string gives zero. There are at most 1,200 rows and 1,200 columns.

- Put one cut between adjacent rows. Above it, cut between two neighboring columns and keep the columns on the left. Below it, choose a column cut independently and keep the columns on the right.
- Count the choice if the sums of all kept digits above and below match. Different cut positions count separately, even with zero totals. No possible cuts means zero.
