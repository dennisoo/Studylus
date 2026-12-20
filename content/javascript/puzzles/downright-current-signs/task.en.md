`currentBends(grid)` takes a rectangular grid of integers and returns [high cells, low cells] on its down-right diagonals.

- Follow each diagonal one row down and one column right at a time. A stretch is a maximal group of consecutive cells with the same value. One cell can be a stretch.
- Count every cell in a stretch as high if both values immediately outside it are lower. Count every cell as low if both are higher.
- A stretch touching either end of its diagonal does not count. Empty grids give [0, 0]. At most 200 rows and columns; values are integers from -1000 to 1000.
