Give `replaceGap xs digit` a row of numbers and one replacement number. Return the first zero-based position where replacing the old value with `digit` gives a row with no equal neighbors.

- The replacement must actually change that position, and all other positions stay as they were.
- The old row may already have no equal neighbors. Check positions from left to right, including repeated values.
- Return `none` if no position works or the row is empty.
