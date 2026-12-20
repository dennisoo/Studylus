## Lists and positions (indices)

A list holds values in order inside square brackets `[...]`, and `[]` is an empty list. Positions (**indices**) start at `0`, while `-1` reads from the back. Reading `items[0]` on an empty list `[]` raises an `IndexError` because there is no item at position `0`.

```python
items = ["a", "b", "c"]
print(items[0], items[-1])
```

Output:

```text
a c
```

```figure
{"type":"cells","alt":"The list a, b, c with the positions 0, 1, 2 from the front and -3, -2, -1 from the back.","rows":[{"names":["items"],"items":["\"a\"","\"b\"","\"c\""],"above":[0,1,2],"below":[-3,-2,-1]}]}
```

## Length, appending, and slicing

- `len(items)` returns how many items are in `items`.
- `items.append(value)` adds a new item to the end of `items`.
- `items[1:]` creates a slice containing every item from position `1` onward (helpful when you already handled `items[0]`).

## Looping over items and checking if empty

A `for` loop steps directly through every item in a list: `for item in items:`. Before reading `items[0]`, check whether the list is empty with `if not items:` (or `if len(items) == 0:`):

```python
scores = [10, 20, 30]
print(len(scores))
for score in scores:
    print(score)
```

Output:

```text
3
10
20
30
```

When picking a starting value before a loop, choose one that fits the empty list too: `0` works for adding or counting, and `1` works for multiplying. When finding a largest item, handle `[]` first (`if not numbers: return None`) and then start from `numbers[0]` so negative-only lists still work.

## References vs. building a new list

Lists are **mutable**, meaning they can be changed in place after they are created. Unlike numbers or strings, assigning `b = a` on a list does **not** copy its items: both names point to the exact same list object. When a function should leave the caller's list untouched, create a new empty list (`result = []`) and `.append(...)` into it instead:

```figure
{"type":"cells","alt":"After b = a, both names refer to one list. After c = a[:], c refers to its own list.","rows":[{"names":["a","b"],"items":[1,2,3],"note":"after `b = a`: one list, two names"},{"names":["c"],"items":[1,2,3],"note":"after `c = a[:]`: a second list"}]}
```

```python
original = [1, 2, 3]
doubled = []
for number in original:
    doubled.append(number * 2)
print(original)
print(doubled)
```

Output:

```text
[1, 2, 3]
[2, 4, 6]
```
