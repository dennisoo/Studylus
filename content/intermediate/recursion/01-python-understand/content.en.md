## Writing recursive functions in Python

Python functions call themselves just like any other function. A common beginner pitfall in Python is calling `my_func(n - 1)` without writing `return` in front of it — the inner call computes an answer, drops it, and the outer call silently returns `None`.

## Integer division and slicing for smaller inputs

- For numbers, `n // 10` removes the last base-10 digit while `n % 10` reads it; `n - 1` steps down by one.
- For lists or strings, `items[1:]` passes the rest of the sequence, and checking `if not items:` handles the empty base case.

```python
def sum_list(items):
    if not items:
        return 0
    return items[0] + sum_list(items[1:])


print(sum_list([4, 5, 6]))
```

Output:

```text
15
```

```figure
{"type":"cells","alt":"Each call of sum_list gets a list that is one item shorter, until the empty list is reached.","rows":[{"label":"1st call","items":[4,5,6],"on":[0],"note":"4 + the rest"},{"label":"2nd call","items":[5,6],"on":[0],"note":"5 + the rest"},{"label":"3rd call","items":[6],"on":[0],"note":"6 + the rest"},{"label":"4th call","items":[],"note":"empty: `return 0`"}]}
```

## Python's recursion limit

Unlike some functional languages, Python does **not** perform tail-call optimization and enforces a call-stack limit (`1000` frames by default) to prevent crashing the interpreter, raising `RecursionError` when a base case is missing or unreachable.
