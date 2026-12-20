`is_balanced(text)` should return `True` if every `(` and `[` in `text` is closed by the matching bracket in the right order and no closing bracket is left over. Otherwise it should return `False`. All other characters are ignored.

For `"(a[b])"` the answer is `True`, for `"([)]"` it is `False`.

The function below is broken: it accepts text with brackets that are never closed, such as `"(("`. Fix it.
