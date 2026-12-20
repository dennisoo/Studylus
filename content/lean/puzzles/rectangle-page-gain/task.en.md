`pageMarks pages start` takes a rectangular grid and an initial column. Return one number for each pair of consecutive rows.

- From the bookmark, read columns to the right, wrapping at the edge, until the two rows differ or all columns have been read.
- Record the first differing column, numbered from zero. Move the bookmark to the column just after it, wrapping if needed.
- If the rows match, record the row width and keep the bookmark. For width zero, record zero.
- If the width is positive, start at `start` modulo the width. Fewer than two rows gives an empty list. Each dimension is at most 80.
