## Writing recursive functions in JavaScript

A JavaScript function can call itself by name, just like it calls any other function. Each call gets its own parameters and its own `const` and `let` variables.

Do not forget `return` in the recursive step. Without it, the inner call computes an answer and drops it, and the outer call returns `undefined`. Calculating with that `undefined` then usually gives `NaN`.

## Making the input smaller

- **Numbers:** `n - 1` steps down by one. `n % 10` reads the last digit of a non-negative integer, and `Math.floor(n / 10)` removes it. Plain `n / 10` is not enough, because `/` keeps the fraction: `47 / 10` is `4.7`.
- **Arrays and strings:** `items.slice(1)` returns a copy without the first item and leaves the original unchanged.

```js
function sumList(items) {
  if (items.length === 0) {
    return 0;
  }
  return items[0] + sumList(items.slice(1));
}

console.log(sumList([4, 5, 6]));
```

Output:

```text
15
```

```figure
{"type":"cells","alt":"Each call of sumList gets an array that is one item shorter, until the empty array is reached.","rows":[{"label":"1st call","items":[4,5,6],"on":[0],"note":"4 + the rest"},{"label":"2nd call","items":[5,6],"on":[0],"note":"5 + the rest"},{"label":"3rd call","items":[6],"on":[0],"note":"6 + the rest"},{"label":"4th call","items":[],"note":"empty: `return 0`"}]}
```

Every `slice(1)` copies the rest of the array. That is fine for short inputs. For longer ones, passing an index along avoids the copies.

## An empty array is truthy

Check `items.length === 0` for the base case. `!items` does **not** work for arrays, because every array counts as true, even an empty one. An empty string does count as false:

```js
console.log(![], !"");
console.log([].length === 0);
```

Output:

```text
false true
true
```

## When the stack is full

The call stack has limited space, and how many calls fit depends on the engine and on the function. If the base case is missing or never reached, the engine stops the program with an error:

- Chrome and Safari: `RangeError: Maximum call stack size exceeded`
- Firefox: `InternalError: too much recursion`
- This app, which uses the QuickJS engine: `InternalError: stack overflow`

Very deep recursion can hit the same limit even when the base case is correct. A loop is the safer choice there.
