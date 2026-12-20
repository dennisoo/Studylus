Give `linkedLevels start goal rows` a starting mark, an ending mark, and up to 32 rows. Return one chosen mark from each row, in row order.

- A row has a limit and at most four candidate marks. Choose a candidate whose distance from the previous mark is at most that row's limit. The previous mark for the first row is `start`.
- The last chosen mark must equal `goal`. Among complete answers, prefer the earliest candidate at the first differing row. Duplicates are allowed.
- Return `none` if impossible, including an empty candidate row. With no rows return `some []` exactly when `start == goal`.
