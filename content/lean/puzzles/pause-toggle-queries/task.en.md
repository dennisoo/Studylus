`pauseTicks ops spans` gets clock commands and independent replay ranges. Return one tick count per range, in the order supplied.

- Each range begins running with zero ticks. A true command toggles running or paused. A false command adds a tick only while running.
- A pair gives the zero-based start (included) and stop (excluded). Ignore indices beyond the command list. An empty or backward range gives zero.
- Commands before the start do not affect that replay. Equal queries give equal answers. No queries give an empty list. There may be 50,000 commands and 50,000 ranges.
