## Core collections

- `list` `[1, 2]`: ordered, mutable.
- `tuple` `(1, 2)` (or `(1,)` for 1 item): ordered, immutable.
- `dict` `{"a": 1}`: key-value map (preserves insertion order); `d.get(k, default)` avoids `KeyError`.
- `set` `{1, 2}` (empty set is `set()`, because `{}` is an empty dict!): unordered unique items, fast `x in s`.

## Slicing and comprehensions

```python
nums = [10, 20, 30, 40]
print(nums[1:-1], nums[-2:])
squares = [n * n for n in nums if n <= 20]
print(squares)
```

Output:

```text
[20, 30] [30, 40]
[100, 400]
```

```figure
{"type":"cells","alt":"nums[1:-1] takes 20 and 30. nums[-2:] takes 30 and 40.","rows":[{"label":"`nums[1:-1]`","items":[10,20,30,40],"on":[1,2],"above":[0,1,2,3]},{"label":"`nums[-2:]`","items":[10,20,30,40],"on":[2,3],"below":[-4,-3,-2,-1]}]}
```

## Unpacking and copying

Starred unpacking captures leftover elements: `head, *tail = [1, 2, 3]` binds `head = 1` and `tail = [2, 3]`. Remember `b = a` creates an alias to the same mutable list or dict; use `a.copy()` or `a[:]` for a separate shallow copy.
