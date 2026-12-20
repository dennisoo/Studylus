## Classic JavaScript traps

1. **`Array.prototype.sort()` defaults to string order:** Without a comparator, `[10, 2, 1].sort()` converts items to strings and returns `[1, 10, 2]`. Always pass `(a, b) => a - b` for ascending numbers!
2. **In-place mutation:** `.sort()` and `.reverse()` mutate the original array and return a reference to that same array. ES2023 adds `.toSorted()` and `.toReversed()` to return fresh copies.
3. **Checking `NaN`:** `NaN` is not equal to anything, not even itself (`NaN === NaN` is `false`). Always use `Number.isNaN(val)` (avoid global `isNaN("abc")`, which coerces strings first).

```figure
{"type":"cells","alt":"Sorted as text, the order is 1, 10, 2. Sorted as numbers, it is 1, 2, 10.","rows":[{"label":"`toSorted()`","items":["\"1\"","\"10\"","\"2\""],"note":"compared as text: \"10\" comes before \"2\""},{"label":"`toSorted((a, b) => a - b)`","items":[1,2,10],"note":"compared as numbers"}]}
```

```js
const nums = [10, 2, 1];
console.log(nums.toSorted());
console.log(nums.toSorted((a, b) => a - b));
console.log(Number.isNaN(Number("abc")));
```

Output:

```text
[1, 10, 2]
[1, 2, 10]
true
```
