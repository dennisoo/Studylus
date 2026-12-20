Given rows of integers and an offset, `edgeColumn(rows, offset)` returns the sum of one chosen cell per row.

- Number rows from zero. On even rows count from the left; on odd rows count from the right. Offset zero means the edge itself.
- A row too short for the offset contributes zero, but still has its row number. Empty input gives zero.
- There are at most 200 rows of at most 200 integers from −100 to 100. The offset is an integer from 0 to 200.
