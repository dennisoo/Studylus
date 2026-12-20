## JSON and regular expressions

`json.loads(text)` turns JSON text into Python dictionaries, lists, strings, numbers, booleans (`true` -> `True`), and `None` (`null`). `json.dumps(obj)` goes the other way.

For pattern matching, always write regex patterns as **raw strings** (`r"\d+"`) so backslashes go straight to `re`.

```python
import json
import re

data = json.loads('{"id": "task-17", "done": true}')
numbers = re.findall(r"\d+", data["id"])
print(data["done"], numbers)
```

Output:

```text
True ['17']
```

## Paths without string-split bugs

Splitting paths on `"/"` or `"."` breaks on folder dots (`"v1.2/README"`) and dotfiles (`".gitignore"`). `PurePosixPath` (and `Path`) exposes `.name`, `.stem`, `.suffix`, and `.with_suffix(...)` reliably without touching the filesystem.

```python
from pathlib import PurePosixPath

p = PurePosixPath("v1.2/reports/q4.csv")
print(p.name, p.stem, p.suffix, PurePosixPath("v1.2/README").suffix == "")
```

Output:

```text
q4.csv q4 .csv True
```
