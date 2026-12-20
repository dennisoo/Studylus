## Function forms and parameters

JavaScript functions can be declared with `function name(a, b) { ... }` or written as arrow expressions `const name = (a, b) => a + b;`.

- **Default parameters:** `function greet(name = "guest")` applies the default only when the argument is missing or `undefined` (not for `null`). Default expressions evaluate freshly on every call, so `items = []` is safe in JavaScript!
- **Rest parameters:** `function sumAll(...nums)` collects all remaining arguments into a real `Array`.
- **Closures:** An inner function remembers variables from its enclosing function even after the outer call returns.

```js
const add = (a, b = 10) => a + b;
console.log(add(5), add(5, 2));
```

Output:

```text
15 7
```
