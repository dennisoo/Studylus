Some functions fail only now and then. Write the decorator `retry(times)`, which is used like this:

```python
@retry(3)
def read_sensor(name):
    ...
```

- If the function raises a `ValueError`, call it again with the same arguments, at most `times` calls in total. `times` is at least `1`.
- As soon as a call works, return its result and do not call the function again.
- If the last allowed call fails too, its `ValueError` reaches the caller.
- All other errors reach the caller at once, without another try.
- The decorated function keeps the name of the original.
