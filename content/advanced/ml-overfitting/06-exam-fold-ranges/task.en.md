Write `fold_ranges(count, folds)` without scikit-learn. It returns the row numbers of the **validation part** of every round of k-fold cross-validation, for `count` rows numbered from 0 and `folds` folds without shuffling.

- `count` and `folds` are whole numbers with `2 <= folds <= count`.
- The folds are consecutive blocks of row numbers, in order, and together they contain every row number exactly once.
- If `count` does not divide evenly by `folds`, the **first** folds get one extra row. The sizes differ by at most 1.
- Return a list of `folds` lists.

Example: for 7 rows and 3 folds the sizes are 3, 2 and 2, so the result is `[[0, 1, 2], [3, 4], [5, 6]]`.
