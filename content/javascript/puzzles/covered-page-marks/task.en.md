`splitMarks(spans, points)` returns one Boolean per point. For [row, col], can two different spans cover the marks at [row, col] and [row, col + 1], one span per mark?

- A span [row, first, last] covers its own row from one endpoint to the other, including both. Endpoints can be in either order. Identical spans are separate if listed twice.
- There are at most 2,000 spans and 2,000 points. Coordinates are integers from -50 to 50; a point's column is at most 49.
- Keep point order and repeats. With no spans, every answer is false. With no points, return an empty array.
