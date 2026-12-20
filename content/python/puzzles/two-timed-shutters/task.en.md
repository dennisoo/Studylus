`shutters(ticks)` takes a string of button presses. Return one character after each tick: the open shutter (`A` or `B`), or `.` if both are closed.

- Both start closed. Each tick presses `A`, `B`, `X` (both buttons), or `.` (neither).
- If a shutter was open at the start of the tick, pressing its button closes it. Nothing can open during that tick.
- If both were closed, one pressed button opens its shutter. When both buttons are pressed, open the shutter that did not open last. The first such tie favors A if neither has opened yet.
- An empty input gives an empty string.
