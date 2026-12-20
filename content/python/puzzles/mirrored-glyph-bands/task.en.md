`band(board)` returns the longest number of consecutive rows that could be prints of one strip. Rows are slash-separated, have equal positive width, and contain `a`, `b`, or question marks. The empty string gives zero. There are at most 1,200 rows and 1,200 columns.

- A print in the next row must reverse the previous row and swap every `a` with `b` and every `b` with `a`.
- Fill each question mark independently with a letter. The same filled row must work with both neighbors in the chosen band. Rows outside the band do not matter.
