Write `manhattan(p, q)`. It returns the Manhattan distance between two points: the sum of the absolute differences of all coordinates, $\sum_i \lvert p_i - q_i \rvert$, like walking along city blocks.

```figure
{"type":"points","alt":"Point p at (1, 1) and point q at (4, 5). A dashed way goes 3 to the right and then 4 up.","caption":"3 + 4 = 7 blocks.","xLabel":"east","yLabel":"north","x":[0,6],"y":[0,6],"groups":[{"label":"p","points":[[1,1]]},{"label":"q","points":[[4,5]]}],"lines":[{"points":[[1,1],[4,1]],"dashed":true},{"points":[[4,1],[4,5]],"dashed":true}]}
```

`p` and `q` are lists of numbers with any number of coordinates, but at least one. If they have a different number of coordinates, raise a `ValueError`. Do not change the lists.
