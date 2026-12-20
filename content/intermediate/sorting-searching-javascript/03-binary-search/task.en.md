Write `findPosition(numbers, wanted)`. `numbers` is a sorted array without duplicates. Return the position of `wanted`, or `-1` if it is not there.

Use binary search: look at the middle, then go on in the half that can still hold the value.

```figure
{"type":"cells","alt":"In the array 3, 8, 14, 21, 29 the middle is 14. For the search for 21, everything up to 14 is ruled out.","caption":"Searching for `21`: the first look rules out everything up to the middle.","rows":[{"items":[3,8,14,21,29],"on":[2],"dim":[0,1],"below":["low","","middle","","high"]}]}
```

`indexOf`, `findIndex` and similar methods are not allowed here, because they look at one value after the other.
