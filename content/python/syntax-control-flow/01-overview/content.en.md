## Branching and direct iteration

- Use `if ... elif ... else` instead of `else if`; inline ternary is `a if cond else b`.
- Python has no C-style `for (int i = 0; i < n; i++)` loop. `for x in items:` yields elements directly.
- Need a numeric sequence? Use `range(stop)` or `range(start, stop, step)` (always stops before `stop`).

## `enumerate`, `zip`, and `for...else`

- `enumerate(items, start=0)` yields `(index, item)` pairs cleanly.
- `zip(a, b)` iterates two sequences together until the shorter one ends.
- A `for ... else:` block runs its `else` branch **only if the loop finished without hitting `break`**.

```python
for pos, ch in enumerate("ab"):
    print(pos, ch)
```

Output:

```text
0 a
1 b
```
