A robot starts at the top left of a grid and wants to get to the bottom right. It only moves right or down. In `grid`, `0` is a free square and `1` is a blocked one. `count_paths(grid)` should return how many paths lead to the goal.

The grid has at least one square, and the start is always free. The goal can be blocked. Then there is no path. Leave `grid` unchanged.

The function fills a table, but it is broken. In this grid there is only one path, but the function returns 3:

```figure
{"type":"cells","alt":"A grid with 2 rows and 3 columns. In row 0, column 1 is blocked. All other squares are free. The start is at the top left, the goal at the bottom right.","caption":"From `S` to `G`: the robot cannot pass the blocked square, so it has to go down first.","rows":[{"label":"row 0","items":["S",1,0],"above":[0,1,2],"on":[1]},{"label":"row 1","items":[0,0,"G"]}]}
```

Find out why and fix it. The tab **Steps** helps: it shows the grid and the table as pictures.
