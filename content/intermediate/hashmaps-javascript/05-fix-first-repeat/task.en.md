`firstRepeat(codes)` should return the first code that shows up for the **second time** when reading `codes` from left to right, or `null` if no code repeats.

For `["a", "b", "a", "b"]` the answer is `"a"`. For `["b", "a", "a", "b"]` the answer is `"a"` too: the second `"a"` comes before the second `"b"`. A code can be a string or a number, and `"1"` and `1` are different codes.

The function below is broken: it returns the very first code, even if that code never repeats. Fix it.
