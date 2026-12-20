`soloSlices labels` takes up to 100,000 numbered labels and returns the number of qualifying nonempty consecutive slices.

- Ask two questions about a slice: Does label 1 occur exactly once? Does label 2 occur exactly once?
- Count the slice only when the answers differ. Other labels may occur any number of times.
- Count by start and end position, even when two slices contain identical labels. Return zero for an empty list.

The code below gives wrong results for some inputs. Find the bug and fix it.
