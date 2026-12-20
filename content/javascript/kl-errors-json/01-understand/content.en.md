## Errors and `try / catch / finally`

JavaScript uses `throw new Error("message")` to signal failures and `try { ... } catch (err) { ... } finally { ... }` to recover or clean up.

- **`finally` always runs:** whether `try` succeeds, throws, or executes `return`.
- **`JSON.parse` vs. `JSON.stringify`:** `JSON.parse` converts valid JSON text into JS values (and throws `SyntaxError` on malformed JSON). `JSON.stringify` serializes JSON-compatible values (omitting `undefined` properties and functions).

```js
const text = '{"ok":true,"count":3}';
const data = JSON.parse(text);
console.log(data.ok, data.count);
```

Output:

```text
true 3
```
