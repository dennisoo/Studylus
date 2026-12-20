## Counting and grouping cleanly

Python's `collections` module replaces boilerplate `if key not in d` checks with purpose-built containers:

- **`Counter(iterable)`** counts hashable items, supports `.most_common(n)`, and returns `0` for missing keys without adding them.
- **`defaultdict(factory)`** calls `factory()` (such as `list` or `int`) when reading a missing key.
- **`deque(items, maxlen=n)`** supports fast appends/pops at both ends and automatically discards the oldest items when full.

```figure
{"type":"cells","alt":"A deque with maxlen 3 holds 1, 2, 3. After append(4) it holds 2, 3, 4.","rows":[{"label":"`deque(maxlen=3)`","items":[1,2,3]},{"label":"`append(4)`","items":[1,2,3,4],"dim":[0],"on":[3],"note":"1 drops out on the left"}]}
```

```python
from collections import Counter, defaultdict

counts = Counter(["a", "b", "a"])
print(counts["a"], counts["missing"], "missing" in counts)

grouped = defaultdict(list)
for word in ["cat", "go", "dog"]:
    grouped[len(word)].append(word)
print(dict(grouped))
```

Output:

```text
2 0 False
{3: ['cat', 'dog'], 2: ['go']}
```

## Streaming with `itertools`

`itertools.groupby(iterable, key=...)` only groups **consecutive** items with the same key. Always sort by the same key first when matching items are scattered through the input.

```python
from itertools import groupby

pairs = [("b", 1), ("a", 2), ("b", 3)]
grouped = {k: [v for _, v in g] for k, g in groupby(sorted(pairs, key=lambda p: p[0]), key=lambda p: p[0])}
print(grouped)
```

Output:

```text
{'a': [2], 'b': [1, 3]}
```
