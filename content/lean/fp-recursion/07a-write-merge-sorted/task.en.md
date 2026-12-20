Write `mergeSorted xs ys`. Both lists are sorted from small to big. The result is one sorted list with all items of both lists. An item that appears in both lists stays in the result twice.

```figure
{"type":"cells","alt":"The sorted lists 1, 4, 6 and 2, 3, 9 are merged into the sorted list 1, 2, 3, 4, 6, 9.","rows":[{"label":"xs","items":[1,4,6]},{"label":"ys","items":[2,3,9]},{"label":"result","items":[1,2,3,4,6,9],"on":[0,1,2,3,4,5]}],"caption":"The result is sorted and contains every item of both lists."}
```

```lean
#eval mergeSorted [1, 4, 6] [2, 3, 9]
#eval mergeSorted [] [5]
#eval mergeSorted [1, 3] [1, 2]
```

Output:

```text
[1, 2, 3, 4, 6, 9]
[5]
[1, 1, 2, 3]
```

Make a table of the shapes of the two lists, as in the lesson on two arguments, and decide the answer for each row. Only the first items of the two lists can come first in the result, and the smaller one does. `List.merge` is not allowed. The tests only use sorted lists.
