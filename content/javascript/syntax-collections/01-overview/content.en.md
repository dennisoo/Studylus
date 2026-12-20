## Arrays & slicing

JavaScript arrays use `.slice(start, end)` (supporting negative offsets like `arr.slice(-2)`) and do **not** support negative bracket indexing like `arr[-1]` — use `arr.at(-1)` instead!

- **Non-mutating vs. mutating:** `.push()`, `.pop()`, `.sort()`, and `.reverse()` mutate in place; `.slice()`, `[...arr]`, `.toSorted()`, and `.toReversed()` return new arrays.
- **Destructuring:** `const [head, ...tail] = items;` unpacks arrays, while `const { name, role = "member" } = user;` unpacks objects with defaults.
- **Optional chaining:** `user?.profile?.city` safely returns `undefined` instead of throwing if an intermediate property is `null` or `undefined`.

```figure
{"type":"cells","alt":"first is 10, rest is the array 20, 30.","caption":"`const [first, ...rest] = nums`","rows":[{"names":["nums"],"items":[10,20,30],"below":[0,1,2]},{"names":["first"],"items":[10]},{"names":["rest"],"items":[20,30],"note":"a new array"}]}
```

```js
const nums = [10, 20, 30];
const [first, ...rest] = nums;
console.log(first, rest, nums.at(-1));
```

Output:

```text
10 [20, 30] 30
```
