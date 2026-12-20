`readyTime(shape, need, events)` returns the earliest time all cells have at least `need` marks, or -1 if this never happens.

- The shape is [rows, columns], each from 0 to 1000. Cells start unmarked at time 0.
- Each event [axis, index, time] marks every cell on row index (axis 0) or column index (axis 1) once. Indices start at zero. Ignore out-of-range indices.
- Events can be unordered or repeated. Apply all events at a time together.
- Times are nonnegative integers up to one million; need is 0–8. There are at most 40,000 events. An empty board or zero need is ready at time 0.
