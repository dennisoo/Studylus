## A Map as memo

In JavaScript, a `Map` fits well as a memo. The key is the question, the value is the answer:

```js
const memo = new Map();

function ways(n) {
  if (n <= 1) return 1;
  if (!memo.has(n)) {
    memo.set(n, ways(n - 1) + ways(n - 2));
  }
  return memo.get(n);
}

console.log(ways(40));
```

Output:

```text
165580141
```

If a question consists of several numbers, join them into one text as the key, such as `"2,3"` for row 2 and column 3. An array does not work here: a `Map` only finds the very same array again, not a new one with the same numbers.

A memo does not make the recursion less deep. For very large numbers, the call stack gets full and the program ends with an error. A table does not have this problem.

## An array as table

For one direction, a single array is enough. It has one cell more than the largest number, because it starts at 0:

```js
const n = 6;
const table = new Array(n + 1).fill(1);
for (let step = 2; step <= n; step++) {
  table[step] = table[step - 1] + table[step - 2];
}
console.log(table.join(" "));
```

Output:

```text
1 1 2 3 5 8 13
```

## An array of arrays

A table with rows and columns is an array of arrays. Create a **new** array for every row. `Array.from` calls the function once per row:

```js
const table = Array.from({ length: 2 }, () => new Array(3).fill(0));
table[0][0] = 5;
console.log(table.join(" | "));

const shared = new Array(2).fill(new Array(3).fill(0));
shared[0][0] = 5;
console.log(shared.join(" | "));
```

Output:

```text
5,0,0 | 0,0,0
5,0,0 | 5,0,0
```

`fill` puts the same row into every place. If you change one, you change "both":

```figure
{"type":"cells","alt":"table[0] and table[1] point to two different arrays. shared[0] and shared[1] point to the same one.","rows":[{"names":["table[0]"],"items":[5,0,0],"on":[0]},{"names":["table[1]"],"items":[0,0,0]},{"names":["shared[0]","shared[1]"],"items":[5,0,0],"on":[0]}]}
```

The step-by-step example after this text counts the paths of the robot from the general lesson. Watch how the table fills, row by row.
