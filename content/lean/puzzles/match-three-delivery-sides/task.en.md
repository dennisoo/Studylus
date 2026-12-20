Use `deliverySides starts hubs ends slack` to choose one entry from each list. Entries give time, rank and cost. The start and end times must match. The hub time can differ from that time by at most `slack`. Maximize the lowest of the three ranks. On a tie minimize the total cost, then choose the lexicographically smallest index triple (start, hub, end). Return `none` if no triple works. Indices start at zero. Each list has at most 12 entries.

The code below gives wrong results for some inputs. Find the bug and fix it.
