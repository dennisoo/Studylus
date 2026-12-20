`first_repeat(codes)` should read the list from left to right and return the first code that shows up for the **second time**. If no code repeats, it returns `None`.

For `["a", "b", "a", "b"]` the answer is `"a"`. For `["a", "b", "b", "a"]` the answer is `"b"`: the second `b` comes before the second `a`.

The function is broken: it returns the very first code, even if that code never repeats. Find out why and fix it.
