## Map and Set are the hash map and the set

JavaScript has the two ideas from the concept lesson built in:

- **`Map`** stores key-value pairs: `set(key, value)`, `get(key)`, `has(key)`, `delete(key)` and `size`.
- **`Set`** stores keys only: `add(key)`, `has(key)`, `delete(key)` and `size`.

Both are typically implemented as hash tables. The language specification only requires that access is on average faster than scanning all entries, so do not rely on an exact cost.

```js
const stock = new Map();
stock.set("pen", 3);
console.log(stock.get("pen"), stock.get("ink"), stock.has("ink"));
stock.set("pen", 5);
console.log(stock.get("pen"), stock.size);
```

Output:

```text
3 undefined false
5 1
```

`get` returns `undefined` for a missing key, and setting an existing key replaces its value.

## Counting with `?? 0`

To count, read the old count and add one. A new key has no count yet, and `?? 0` turns that `undefined` into `0`:

```js
const counts = new Map();
for (const word of ["red", "blue", "red"]) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}
console.log(counts.get("red"), counts.get("blue"), counts.size);
```

Output:

```text
2 1 2
```

## Order and keys

A `Map` and a `Set` keep the order in which keys were first added. Looping over them gives that order.

Any value can be a key. Objects and arrays are compared by **identity**, not by what they contain, so two arrays that look equal are two different keys:

```js
const seen = new Set();
seen.add([1, 2]);
seen.add([1, 2]);
console.log(seen.size);

const first = [1, 2];
seen.add(first);
seen.add(first);
console.log(seen.size);
```

Output:

```text
2
3
```

## Why not a plain object?

A plain object turns every key except symbols into a string, so `1` and `"1"` become the same key. It also inherits properties such as `toString` from `Object.prototype`. A `Map` keeps keys as they are, which makes it the safer general-purpose hash map.

## Map and Set instead of `includes`

`array.includes(x)` checks the items one by one, so it takes about `n` steps for `n` items. Inside a loop, that adds up. `set.has(x)` does not scan all entries, so a loop of `n` lookups stays far cheaper:

```js
const banned = new Set(["spam", "scam"]);
const posts = ["hello", "spam", "news"];
const ok = posts.filter((post) => !banned.has(post));
console.log(ok.join(", "));
```

Output:

```text
hello, news
```
