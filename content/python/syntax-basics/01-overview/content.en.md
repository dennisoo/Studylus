## Blocks, division, and operators

Python marks code blocks with a colon `:` and 4-space indentation instead of braces `{}`, and uses newlines instead of semicolons.

- **Division:** `/` always produces a `float` (`7 / 2 == 3.5`); `//` floors toward negative infinity (`7 // 2 == 3`, `-7 // 2 == -4`).
- **Powers & booleans:** `2 ** 3 == 8` (not `^`). Booleans are capitalized (`True`, `False`) and combined with `and`, `or`, `not`.
- **Strings:** f-strings like `f"{name}: {score}"` interpolate any expression.

```python
print(7 / 2, 7 // 2, -7 // 2)
print(2 ** 3, True and not False)
```

Output:

```text
3.5 3 -4
8 True
```

## Truthiness, None, and `is` vs `==`

Python has `None` instead of `null`. Always compare against `None` using `is None` or `is not None` (`is` checks object identity; `==` checks value equality). In conditions, `None`, `0`, `0.0`, `""`, `[]`, `{}`, and `set()` evaluate to `False` (falsy).
