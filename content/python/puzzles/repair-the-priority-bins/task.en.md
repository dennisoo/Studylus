`bins(values, low, high)` returns the priority values with each batch stably sorted into three groups. Values up to and including `low` come first, then values up to and including `high`, then higher values. Within a group, keep the original order. A negative entry is a batch marker: keep it in place and never move a value across it. Assume `0 <= low <= high`. An empty list returns `[]`.

The code below gives wrong results for some inputs. Find the bug and fix it.
