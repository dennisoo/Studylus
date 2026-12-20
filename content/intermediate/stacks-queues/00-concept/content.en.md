## Which item comes out first?

Picture a pile of plates. You put a plate on top, and you also take from the top. The plate you added **last** comes off **first**. That is a **stack**.

```figure
{"type":"stack","alt":"A pile of plates: green on top, blue below, red at the bottom. Plates are added and taken at the top.","items":[{"text":"green","note":"added last, comes off first","on":true},{"text":"blue"},{"text":"red","note":"added first, comes off last"}]}
```

Now picture a line at a bakery. New people join at the back, and the person at the front is served. Whoever came **first** is served **first**. That is a **queue**.

```figure
{"type":"cells","alt":"A line with ana at the front, then ben, then cy at the back.","rows":[{"items":["ana","ben","cy"],"on":[0],"above":["front","","back"],"note":"ana came first and is served first"}]}
```

Both hold items in order. They only differ in which end you take from:

- **Stack:** last in, first out (**LIFO**). Adding is called *push*, removing is called *pop*.
- **Queue:** first in, first out (**FIFO**). Adding is called *enqueue*, removing is called *dequeue*.

The example uses Python, but the idea is the same in every language:

```python
from collections import deque

pile = ["red", "blue", "green"]
line = deque(["red", "blue", "green"])
print(pile.pop(), line.popleft())
```

Output:

```text
green red
```

## Where you meet them

- **Stack:** undo in an editor, matching brackets, and the call stack, where the function called last finishes first.
- **Queue:** print jobs, messages waiting to be handled, and exploring a graph level by level.

A good rule of thumb: if the newest open task has to be finished first, use a stack. If everything should be handled in order of arrival, use a queue.

## Why they are fast

Adding and removing only happens at the ends, so there is no need to search through the other items. With a suitable structure, a step takes about the same time however many items are waiting: **O(1)**, for some structures averaged over many steps.

Taking the front item from a plain array-like list is the trap. All remaining items may have to move up by one, which is **O(n)**. That is why many languages offer a separate structure for queues.
