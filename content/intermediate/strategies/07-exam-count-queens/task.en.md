Write `count_queens(n)`. A board has `n` rows and `n` columns. Return in how many ways you can place `n` queens on it so that no two queens attack each other.

Two queens attack each other if they are in the same row, in the same column, or on the same diagonal, no matter how far apart they are. Here is one of the two solutions for `n = 4`:

```figure
{"type":"cells","alt":"A board with 4 rows and 4 columns. The queens are in row 0 column 1, row 1 column 3, row 2 column 0 and row 3 column 2.","rows":[{"items":[" ","Q"," "," "],"on":[1]},{"items":[" "," "," ","Q"],"on":[3]},{"items":["Q"," "," "," "],"on":[0]},{"items":[" "," ","Q"," "],"on":[2]}]}
```

Mirrored and rotated boards count separately. `n` is a whole number, 1 or greater.
