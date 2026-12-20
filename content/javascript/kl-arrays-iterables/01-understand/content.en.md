## Higher-order Array methods

Instead of allocating an empty array and pushing inside a loop, JavaScript arrays provide composable transforms:

- **`filter` & `map`:** select items and transform each surviving item.
- **`flatMap`:** map each item to an array and flatten one level in a single pass.
- **`reduce(fn, initial)`:** fold an array into a single value. Always pass an explicit initial value so empty arrays do not throw!
- **`some` & `every`:** return `true`/`false` and stop early as soon as the outcome is decided.

```figure
{"type":"cells","alt":"filter keeps 3 and 5, map doubles them to 6 and 10, reduce adds them to 16.","rows":[{"label":"`numbers`","items":[1,3,5],"on":[1,2]},{"label":"`filter((n) => n > 2)`","items":[3,5]},{"label":"`map((n) => n * 2)`","items":[6,10]},{"label":"`reduce((a, b) => a + b, 0)`","items":[16]}]}
```

```js
const groups = [[1, 2], [3], []];
const doubled = groups.flatMap((g) => g.map((x) => x * 2));
const sum = doubled.reduce((acc, n) => acc + n, 0);
console.log(doubled, sum);
```

Output:

```text
[2, 4, 6] 12
```
