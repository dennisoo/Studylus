`meet(a, b)` gets two repeating dial windows. Return the earliest nonnegative tick when both dials are open and both stay open at the next tick. Return −1 if this never happens.

- Each dial is a tuple (period, start, width). In every period its window covers width consecutive ticks beginning at start and wrapping if needed.
- A width of zero never opens; a full-width window never closes.
- Values are integers. Periods are 1 through 40, starts are from zero to period minus one, and widths are from zero through period.
