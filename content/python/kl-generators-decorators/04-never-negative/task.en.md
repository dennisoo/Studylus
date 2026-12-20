Write the decorator `never_negative(function)`. The decorated function returns the same number as the original, but `0` if the original result is negative.

- It must work with any arguments, also with keyword arguments.
- Each call of the decorated function calls the original exactly once.
- The decorated function keeps the name of the original.

Used as a decorator it looks like this:

```python
@never_negative
def money_left(budget, spent):
    return budget - spent
```
