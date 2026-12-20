## Guess the number

Someone picks a number from 1 to 100. After each guess you hear "higher" or "lower". Hardly anyone starts with 1, 2, 3. You say 50, and half of the numbers are gone at once.

A program can search a list in both ways:

- **Linear search** looks at one value after the other. It works for every list.
- **Binary search** looks at the middle and drops the half that cannot hold the value. It only works if the list is **sorted**.

```figure
{"type":"cells","alt":"Binary search for 42 in eight sorted numbers. It looks at 21, then at 35, then at 42. After each look, the values that are ruled out are dashed.","caption":"Searching for `42`. The dashed values are already ruled out.","rows":[{"label":"1st look","items":[3,8,14,21,29,35,42,50],"on":[3],"below":["low","","","middle","","","","high"],"note":"21 is too small"},{"label":"2nd look","items":[3,8,14,21,29,35,42,50],"on":[5],"dim":[0,1,2,3],"below":["","","","","low","middle","","high"],"note":"35 is too small"},{"label":"3rd look","items":[3,8,14,21,29,35,42,50],"on":[6],"dim":[0,1,2,3,4,5],"below":["","","","","","","middle","high"],"note":"found, `low` is here too"}]}
```

Three looks instead of seven. With a million values, binary search needs at most 20 looks, because a million can only be halved about 20 times.

## Big-O: how the work grows

Seconds depend on the computer. A better question is: **what happens to the number of steps when there is more data?** Big-O notation answers it. The letter **n** stands for the number of items.

```figure
{"type":"lines","alt":"Steps for 1 to 16 items. The line for n squared shoots up and reaches 64 steps at 8 items. n log n reaches 64 steps at 16 items. n reaches 16 steps. log n stays almost flat and reaches 4 steps.","xLabel":"number of items n","yLabel":"steps","lines":[{"label":"O(n²)","values":[1,4,9,16,25,36,49,64]},{"label":"O(n log n)","values":[0,2,4.8,8,11.6,15.5,19.7,24,28.5,33.2,38.1,43,48.1,53.3,58.6,64]},{"label":"O(n)","values":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]},{"label":"O(log n)","values":[0,1,1.58,2,2.32,2.58,2.81,3,3.17,3.32,3.46,3.58,3.7,3.81,3.91,4],"on":true}]}
```

- **O(1)**: the number of steps stays the same, such as reading one item by its position.
- **O(log n)**: twice the data means one more step. Binary search does this.
- **O(n)**: twice the data means twice the steps. Linear search does this.
- **O(n log n)**: twice the data means a little more than twice the steps. Fast sorting does this, as you will see below.
- **O(n²)**: twice the data means four times the steps. A loop over all items inside another loop over all items does this.

For small lists the difference hardly matters. It becomes huge when the data grows:

```figure
{"type":"cells","alt":"Steps for 10, 100 and 1000 items. Binary search: 4, 7 and 10. Linear search: 10, 100 and 1000. n squared: 100, 10 000 and 1 000 000.","caption":"Steps in the worst case for 10, 100 and 1000 items.","rows":[{"label":"binary search, O(log n)","items":["    4    ","    7    ","   10    "],"on":[2],"above":["n = 10","n = 100","n = 1000"]},{"label":"linear search, O(n)","items":["   10    ","   100   ","  1000   "],"on":[2]},{"label":"loop in a loop, O(n²)","items":["   100   "," 10 000  ","1 000 000"],"on":[2]}]}
```

Big-O only keeps what matters for large n. Whether a loop takes `n` or `3 * n` steps, both are O(n).

## Simple sorting: compare neighbours

**Bubble sort** walks through the list and swaps two neighbours whenever they are in the wrong order. After the first round, the largest value is at the end:

```figure
{"type":"cells","alt":"One round of bubble sort on 5, 2, 9, 1. 5 and 2 are swapped, 5 and 9 stay, 9 and 1 are swapped. Then 9 is at the end.","rows":[{"label":"start","items":[5,2,9,1],"on":[0,1],"note":"5 > 2: swap"},{"items":[2,5,9,1],"on":[1,2],"note":"5 < 9: stay"},{"items":[2,5,9,1],"on":[2,3],"note":"9 > 1: swap"},{"label":"after round 1","items":[2,5,1,9],"on":[3],"note":"9 is in its final place"}]}
```

Each round puts at least one more value in its final place, so the work is one loop inside another: **O(n²)**.

## Faster sorting: split and merge

Two lists that are already sorted are easy to join: compare the two front values and take the smaller one, again and again. **Merge sort** builds on that. It splits the list until each part has only one value, because one value is always sorted. Then it merges the parts back together:

```figure
{"type":"tree","alt":"Merge sort of 5, 2, 9, 1. The list is split into 5 2 and 9 1, then into single values. Merging gives 2 5 and 1 9, and finally 1 2 5 9.","caption":"On the way down the list is split. The small text shows each part after merging, on the way back up.","trees":[{"root":["5 2 9 1",["5 2","5","2"],["9 1","9","1"]],"labels":{"5 2 9 1":"1 2 5 9","5 2":"2 5","9 1":"1 9"},"on":["5 2 9 1"]}]}
```

Halving gives about log n levels, and merging one level takes about n steps. Together that is **O(n log n)**. For a million values, this is about 20 million steps instead of a trillion.

## Which one to use

- Searching only once? Linear search is fine. Sorting first would be more work.
- Searching the same data again and again? Sort it once, then use binary search. If you only need exact matches, a hash map or set is a good choice too.
- Sorting in everyday code? Use the sort function of your language. Writing your own is practice for understanding it.
