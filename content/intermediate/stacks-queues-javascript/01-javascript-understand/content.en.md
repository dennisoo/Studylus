## An array is a stack

The end of an array is the top of the stack:

- `push(item)` puts an item on top.
- `pop()` removes the top item and returns it.
- `stack.at(-1)` looks at the top without removing it. `stack[-1]` does not work for this in JavaScript.

```js
const stack = ["a", "b"];
stack.push("c");
console.log(stack.at(-1));
console.log(stack.pop());
console.log(stack.length);
```

Output:

```text
c
c
2
```

## An array is also a simple queue

JavaScript has no built-in queue class. For short queues, use `push(item)` to add at the back and `shift()` to remove from the front:

```js
const line = ["ana", "ben"];
line.push("cy");
console.log(line.shift());
console.log(line.length, line[0]);
```

Output:

```text
ana
2 ben
```

`shift()` moves every remaining item one place to the left. Engines may speed this up, but do not rely on it for long queues. Instead, leave the items in place and remember where the front is:

```js
const queue = ["ana", "ben"];
let front = 0;
while (front < queue.length) {
  const name = queue[front];
  front += 1;
  if (name === "ana") {
    queue.push("cy");
  }
  console.log(name);
}
```

Output:

```text
ana
ben
cy
```

```figure
{"type":"cells","alt":"After one step, ana is handled, front points to ben, and cy has joined at the back.","rows":[{"label":"after the first round","items":["ana","ben","cy"],"dim":[0],"on":[1],"below":["done","front",""]}]}
```

The handled items stay in the array, so this fits best when the queue is dropped after the work is done.

## Empty does not mean error

`pop()` and `shift()` return `undefined` on an empty array. The program goes on, and the `undefined` can cause trouble much later. Check `length` first. `if (stack)` is not enough, because an empty array counts as true:

```js
const stack = [];
console.log(stack.pop());
if (stack.length > 0) {
  console.log("undo");
} else {
  console.log("nothing to undo");
}
```

Output:

```text
undefined
nothing to undo
```
