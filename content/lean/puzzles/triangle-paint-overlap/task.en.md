`stripeArea side period ink` takes a sheet size, a stripe period and a painted width. Return how many painted cells remain in the lower triangle.

- Rows and columns start at zero. The sheet has `side` rows and columns. Keep cells where the column is at most the row.
- A column is painted when its remainder after division by `period` is less than `ink`.
- The side is at most 10¹². The period is from 1 to 10,000. The painted width is from zero to the period. An empty sheet gives zero.
