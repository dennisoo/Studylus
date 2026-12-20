## A list is a stack

The end of a `list` is the top of the stack:

- `append(item)` puts an item on top.
- `pop()` removes the top item and returns it.
- `stack[-1]` looks at the top without removing it.

```python
stack = ["a", "b"]
stack.append("c")
print(stack[-1])
print(stack.pop())
print(stack)
```

Output:

```text
c
c
['a', 'b']
```

## A deque is a queue

For a queue, use `deque` (say "deck") from the `collections` module. `append(item)` adds at the back and `popleft()` removes from the front:

```python
from collections import deque

line = deque(["ana", "ben"])
line.append("cy")
print(line.popleft())
print(len(line), line[0])
```

Output:

```text
ana
2 ben
```

A list could do this with `pop(0)`, but then every remaining item moves one place to the left. That is **O(n)** for each removal, while `popleft()` is **O(1)**.

A deque is not a better list, though: reading an item in the middle of a long deque is slow. Use a list when you need items by position.

## Check before you take

`pop()` and `popleft()` raise `IndexError` when nothing is left. Empty lists and deques count as false, so a simple check is enough:

```python
stack = []
if stack:
    print(stack.pop())
else:
    print("nothing to undo")
```

Output:

```text
nothing to undo
```
