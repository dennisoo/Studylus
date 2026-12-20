Write the generator function `chunks(items, size)`. It yields the items in lists of length `size`. The last list may be shorter. If there are no items, it yields nothing.

- `items` can be any iterable, also a generator. So you cannot rely on `len(items)` or `items[0]`.
- `size` is at least `1`.
- Yield each list as soon as it is full, before you read the next item.
