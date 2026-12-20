## Branching and ternary expressions

JavaScript uses `if (...) { ... } else if (...) { ... } else { ... }` and the ternary `cond ? a : b`. For multi-way constant checks, `switch` matches with `===` and requires `break` (or `return`) to prevent fall-through.

## Loops in JavaScript

- **Values directly:** `for (const item of items)` iterates elements of arrays, strings, `Set`, or `Map` (`for...in` iterates object *keys*, so avoid `for...in` on arrays).
- **Index + value:** `for (const [index, item] of items.entries())`.
- **Numeric counting:** `for (let i = 0; i < n; i++)`.

```js
const words = ["x", "y"];
for (const [idx, word] of words.entries()) {
  console.log(idx, word);
}
```

Output:

```text
0 x
1 y
```
