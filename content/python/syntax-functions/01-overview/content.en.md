## Default and keyword arguments

Parameters can define default values (`def greet(name, mark="!")`) and callers can pass arguments by name (`greet("Ada", mark=".")`).

**Trap:** Python evaluates default values **once at `def` time**, not on each call. Never use `items=[]` or `cache={}` as a default — use `None` and create a new container inside the function.

```python
def add_item(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket


print(add_item("a"))
print(add_item("b"))
```

Output:

```text
['a']
['b']
```

## Returning tuples and variable scope

Returning `return a, b` packs a tuple that callers unpack as `x, y = fn()`. Assigning to a variable inside a function creates a **local** variable unless `global` or `nonlocal` is used; reading an outer variable works unless the function also assigns to that same name anywhere in its body.
