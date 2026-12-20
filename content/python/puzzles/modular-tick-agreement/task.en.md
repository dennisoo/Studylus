`sync(left, right)` gets two lists of segment lengths. Return the earliest positive integer tick at which both strips show exactly the same progress within their current segments. Return −1 if none exists.

- Both strips start at tick zero. Each segment starts when the previous one ends. Its progress is elapsed ticks since its start divided by its length.
- At a segment boundary the new segment shows zero. After the last segment the strip shows nothing. An empty strip never shows anything.
- Each list contains at most 20,000 integer lengths, each from 1 through one trillion.
