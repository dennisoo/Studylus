Write `merge(left, right)`. Both are lists of numbers that are already sorted. Return one new sorted list with all values from both. Duplicates stay in, and `left` and `right` stay unchanged.

Compare the two values at the front and take the smaller one. Do this until one list is used up:

```figure
{"type":"cells","alt":"left is 2, 7 and right is 3, 5, 9. 2 is already taken. Now 7 and 3 are compared, and 3 is taken next.","caption":"`2` is already taken. Next, `7` and `3` are compared.","rows":[{"names":["left"],"items":[2,7],"dim":[0],"on":[1]},{"names":["right"],"items":[3,5,9],"on":[0]},{"names":["result"],"items":[2]}]}
```

`sorted` and `.sort()` are not allowed, because they would not use that both lists are already sorted.
