Write `pairwise(points)`. `points` is a list of points, each a list of numbers, all with the same number of coordinates.

Return the **distance matrix** as a list of lists: the cell `matrix[i][j]` is the straight-line (Euclidean) distance between `points[i]` and `points[j]`, rounded to 4 decimals. So the diagonal is `0.0`, and the matrix is the same when you swap rows and columns.

```figure
{"type":"cells","alt":"Distance matrix of three points. Row 0: 0, 5, 10. Row 1: 5, 0, 5. Row 2: 10, 5, 0.","caption":"The points [0, 0], [3, 4] and [6, 8]. The diagonal is 0.","rows":[{"label":"point 0","items":[0,5,10],"above":["to 0","to 1","to 2"],"on":[0]},{"label":"point 1","items":[5,0,5],"on":[1]},{"label":"point 2","items":[10,5,0],"on":[2]}]}
```

You may use `math.dist`. An empty list gives an empty list. If two points have a different number of coordinates, raise a `ValueError`. Do not change the lists.
