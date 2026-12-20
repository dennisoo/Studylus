Write `find_position(numbers, wanted)`. `numbers` is a sorted list without duplicates. Return the position of `wanted`, or `None` if it is not there.

Use binary search: look at the middle, then go on in the half that can still hold the value.

```figure
{"type":"cells","alt":"In the list 3, 8, 14, 21, 29 the middle is 14. For the search for 21, everything up to 14 is ruled out.","caption":"Searching for `21`: the first look rules out everything up to the middle.","rows":[{"items":[3,8,14,21,29],"on":[2],"dim":[0,1],"below":["low","","middle","","high"]}]}
```

`list.index` is not allowed here, because it looks at one value after the other.
