## Methods that mutate in place return `None`

In Python, mutating methods like `items.sort()`, `items.reverse()`, and `items.append(x)` change the list **in place** and return `None` so you never mistake them for pure copies. Use `sorted(items)` or `reversed(items)` when you want a new sequence.

## Nested list trap: `[[0] * n] * m`

Multiplying a list of lists repeats references to the **same inner row**. Build independent rows with a comprehension:

```python
grid = [[0] * 2 for _ in range(2)]
grid[0][0] = 9
print(grid)
```

Output:

```text
[[9, 0], [0, 0]]
```

```figure
{"type":"cells","alt":"With multiplication, both rows are the same list. With a comprehension, every row is its own list.","rows":[{"names":["grid[0]","grid[1]"],"items":[9,0],"on":[0],"note":"`[[0] * 2] * 2`: one row, two names"},{"names":["grid[0]"],"items":[9,0],"on":[0],"note":"comprehension: own row"},{"names":["grid[1]"],"items":[0,0],"note":"own row, unchanged"}]}
```

## `try`/`except` and `with`

Catch only the specific exception you expect (`except ValueError:`), and use `with ... as ...:` so streams and files close automatically even when an error occurs.
