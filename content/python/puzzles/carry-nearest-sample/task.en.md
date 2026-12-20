`fill(values)` takes up to 500 signed readings, some missing, and returns a filled list of the same length.

- Keep every original reading, including zero and duplicates.
- Replace a missing value (`None`) with the nearest original reading by position. If two are equally near, use the earlier one. Replacements cannot supply other readings.
- If all readings are missing, leave them missing. An empty list stays empty.

The code below gives wrong results for some inputs. Find the bug and fix it.
