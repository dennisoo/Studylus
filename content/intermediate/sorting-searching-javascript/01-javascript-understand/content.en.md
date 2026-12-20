## Sorting: pass a compare function

Without a compare function, JavaScript sorts values as text. For numbers, always say how to compare:

```js
const points = [40, 7, 100];
console.log(points.toSorted().join(" "));
console.log(points.toSorted((a, b) => a - b).join(" "));
```

Output:

```text
100 40 7
7 40 100
```

The function gets two items. A negative result puts `a` first, a positive result puts `b` first, and `0` means they count as equal.

`toSorted` returns a **new** array. `sort` changes the array itself and returns the same array, so `const copy = points.sort(...)` is not a copy.

## Sort by more than one thing

If the first comparison gives `0`, `||` goes on to the second one:

```js
const words = ["pear", "fig", "apple", "kiwi"];
console.log(words.toSorted((a, b) => a.length - b.length).join(" "));
console.log(words.toSorted((a, b) => b.length - a.length || a.localeCompare(b)).join(" "));
```

Output:

```text
fig pear kiwi apple
apple kiwi pear fig
```

The first line also shows that the sort is **stable**: `pear` and `kiwi` are equally long, so they keep their original order. In the second line, long words come first, and `localeCompare` puts words of the same length in alphabetical order.

## Searching in an array

`indexOf`, `includes` and `find` go through the array item by item, so they take O(n). JavaScript has no built-in binary search. If you search the same sorted array very often, you write it yourself. If you only need to know whether a value is there, a `Set` is usually simpler.

## How a sort works inside

The step-by-step example after this text is **insertion sort**. It works like sorting playing cards in your hand: take the next card and slide it to the left until it fits.

```figure
{"type":"cells","alt":"Insertion sort on 5, 2, 9, 1. The sorted part on the left grows by one value per round: 5, then 2 5, then 2 5 9, then 1 2 5 9.","caption":"The highlighted part on the left is sorted and grows by one value per round.","rows":[{"label":"start","items":[5,2,9,1],"on":[0]},{"label":"insert 2","items":[2,5,9,1],"on":[0,1]},{"label":"insert 9","items":[2,5,9,1],"on":[0,1,2]},{"label":"insert 1","items":[1,2,5,9],"on":[0,1,2,3]}]}
```

In the worst case every value slides past all values before it, so it takes O(n²). The language does not prescribe which algorithm `sort` uses. Engines usually pick one that takes O(n log n).
