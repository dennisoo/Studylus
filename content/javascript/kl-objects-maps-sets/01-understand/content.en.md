## When to pick `Map` or `Set` over plain objects

Plain objects `{ }` convert keys to strings (or symbols) and inherit prototype properties such as `constructor` and `toString`. Always check own properties with `Object.hasOwn(obj, key)` when treating a plain object as a dictionary — or reach for `Map`:

- **`Map`:** preserves insertion order, supports non-string keys, exposes `.size`, and never collides with prototype keys.
- **`Set`:** stores unique values with `set.has(x)`, `set.add(x)`, and `set.delete(x)`.

```js
const counts = new Map();
for (const key of ["toString", "toString", "a"]) {
  counts.set(key, (counts.get(key) ?? 0) + 1);
}
console.log(counts.get("toString"), counts.size);
```

Output:

```text
2 2
```
