## Sorting: use what is built in

`sorted(items)` returns a **new** list. `items.sort()` changes the list itself and returns `None`:

```python
points = [40, 7, 19]
print(sorted(points), points)
points.sort()
print(points)
```

Output:

```text
[7, 19, 40] [40, 7, 19]
[7, 19, 40]
```

A common slip is `points = points.sort()`. After that, `points` is `None`.

## Sort by something else: key

`key` takes a function. Python calls it once for each item and sorts by the results. If the function returns a tuple, the second part decides when the first parts are equal:

```python
words = ["pear", "fig", "apple", "kiwi"]
print(sorted(words, key=len))
print(sorted(words, key=lambda word: (-len(word), word)))
```

Output:

```text
['fig', 'pear', 'kiwi', 'apple']
['apple', 'kiwi', 'pear', 'fig']
```

The first line also shows that the sort is **stable**: `pear` and `kiwi` are equally long, so they keep their original order. The minus sign in the second line puts long words first, while words of the same length stay in alphabetical order.

## Searching in a sorted list: bisect

On a list, `in` and `index` look at one item after the other, so they take O(n). The module `bisect` halves the range instead. `bisect_left` returns the position where a value is, or where it would have to go:

```python
from bisect import bisect_left

numbers = [3, 8, 14, 21]
print(bisect_left(numbers, 14), bisect_left(numbers, 10))
```

Output:

```text
2 2
```

Both answers are `2`, so check afterwards whether the value is really there. First make sure that the position is inside the list: for a value larger than all others, `bisect_left` returns `len(numbers)`. If the list is not sorted, the result is meaningless, and Python does not warn you.

## How a sort works inside

The step-by-step example after this text is **insertion sort**. It works like sorting playing cards in your hand: take the next card and slide it to the left until it fits.

```figure
{"type":"cells","alt":"Insertion sort on 5, 2, 9, 1. The sorted part on the left grows by one value per round: 5, then 2 5, then 2 5 9, then 1 2 5 9.","caption":"The highlighted part on the left is sorted and grows by one value per round.","rows":[{"label":"start","items":[5,2,9,1],"on":[0]},{"label":"insert 2","items":[2,5,9,1],"on":[0,1]},{"label":"insert 9","items":[2,5,9,1],"on":[0,1,2]},{"label":"insert 1","items":[1,2,5,9],"on":[0,1,2,3]}]}
```

In the worst case every value slides past all values before it, so it takes O(n²). The built-in sort needs O(n log n) at most.
