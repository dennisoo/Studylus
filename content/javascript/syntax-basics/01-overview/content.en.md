## Variables, blocks, and numbers

JavaScript uses curly braces `{ }` for blocks and semicolons to end statements. Declare variables with `const` when they will not be reassigned, and `let` when they will change (avoid legacy `var`).

- **Numbers:** JavaScript has one `number` type for integers and floats (`7 / 2 === 3.5`). Use `Math.trunc(x)` or `Math.floor(x)` when you want an integer quotient.
- **Booleans & operators:** Lowercase `true` and `false`, combined with `&&`, `||`, and `!`. Use `**` for powers (`2 ** 3 === 8`).
- **Template literals:** Backticks support `${expr}` interpolation.

```js
console.log(7 / 2, Math.floor(7 / 2), Math.trunc(-7 / 2));
console.log(2 ** 3 === 8, true && !false);
```

Output:

```text
3.5 3 -3
true true
```

## Strict equality, `null`, and `undefined`

JavaScript distinguishes `undefined` (missing value or no return) from `null` (explicitly empty). Always compare with `===` and `!==` instead of `==` or `!=`, because `==` coerces types implicitly (for example `0 == ""` is `true`, whereas `0 === ""` is `false`). Use `??` (nullish coalescing) when you only want a fallback for `null` or `undefined`.
