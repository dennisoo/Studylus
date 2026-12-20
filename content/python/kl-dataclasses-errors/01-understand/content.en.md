## Modeling data with `@dataclass`

Instead of passing untyped tuples or dictionaries everywhere, `@dataclass` creates `__init__`, `__repr__`, and `==` automatically from annotated fields. Always use `field(default_factory=list)` for mutable defaults so instances never share one list.

```python
from dataclasses import dataclass, field


@dataclass
class TaskList:
    title: str
    items: list[str] = field(default_factory=list)


inbox = TaskList("Inbox")
inbox.items.append("review")
print(inbox)
```

Output:

```text
TaskList(title='Inbox', items=['review'])
```

## Narrow exceptions (`try` / `except` / `else` / `finally`)

Catch the **specific** exception you expect (like `ValueError` or `ZeroDivisionError`), never a bare `except:` or broad `except Exception:`. The optional `else:` block runs only when `try:` succeeded, and `finally:` runs whether an error happened or not.

```python
def parse_ratio(text: str) -> float | None:
    try:
        num = int(text)
    except ValueError:
        return None
    else:
        return num / 2


print(parse_ratio("5"), parse_ratio("bad"))
```

Output:

```text
2.5 None
```
