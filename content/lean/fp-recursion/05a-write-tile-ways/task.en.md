A path of `n` cells in a row is to be covered with tiles. A tile is either 1 cell long or 2 cells long, and the order of the tiles matters. `tileWays n` is the number of different ways to cover the path.

For `n = 3` there are 3 ways: three short tiles, a short tile followed by a long one, and a long tile followed by a short one.

```figure
{"type":"cells","alt":"Three ways to cover a path of three cells: tiles of length 1, 1, 1; tiles of length 1, 2; tiles of length 2, 1.","rows":[{"label":"way 1","items":[1,1,1]},{"label":"way 2","items":[1,2]},{"label":"way 3","items":[2,1]}],"caption":"Every number is the length of one tile. Each way adds up to 3."}
```

```lean
#eval tileWays 3
#eval tileWays 0
```

Output:

```text
3
1
```

There is exactly one way to cover an empty path: use no tiles at all. This is the base case, together with `tileWays 1`.

To find the rule for longer paths, look at the **first** tile. If it is short, `n - 1` cells are left to cover. If it is long, `n - 2` cells are left. Every way to cover the path starts with one of the two, and no way is counted twice.

Use recursion on the number with the patterns `0`, `1` and `n + 2`. Do not build the tilings themselves: only count them.
