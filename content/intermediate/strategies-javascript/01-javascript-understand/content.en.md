## Greedy: sort first, then one loop

Most greedy solutions sort the data and then go through it once. The important part is **what** you sort by. The comparison function gets two items and returns a negative number if the first one belongs first:

```js
const meetings = [[13, 15], [9, 12], [10, 11]];
const byEnd = meetings.toSorted((a, b) => a[1] - b[1]);
console.log(byEnd.join(" | "));
```

Output:

```text
10,11 | 9,12 | 13,15
```

`toSorted` returns a new array. `sort` would change the original one.

## Divide and conquer: one call per part

```js
function largest(numbers) {
  if (numbers.length === 1) return numbers[0];
  const middle = Math.floor(numbers.length / 2);
  const left = largest(numbers.slice(0, middle));
  const right = largest(numbers.slice(middle));
  return Math.max(left, right);
}

console.log(largest([3, 9, 4, 7]));
```

Output:

```text
9
```

This only shows the pattern. For the largest number, a simple loop does the same work, and JavaScript has `Math.max(...numbers)`.

## Backtracking: choose, go on, undo

With one shared array, every choice has to be undone:

- **Choose:** add the number to `picked`.
- **Go on:** call the function for the next position.
- **Undo:** remove the number again. Now `picked` is exactly as it was before the choice.

If you want to keep a selection, store a **copy**. Otherwise all results are the same array, and it changes later:

```js
const picked = [1, 2];
const results = [picked, [...picked]];
picked.pop();
console.log(results.join(" | "));
```

Output:

```text
1 | 1,2
```

The step-by-step example after this text prints every selection of three numbers. Watch how `picked` grows and shrinks.
