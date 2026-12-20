Write `confusion(actual, predicted, positive)`. `actual` and `predicted` are lists of the same length that hold labels (numbers or strings). They may be empty. `positive` is the label of the group we look for.

Return a dict with these four counts:

- `"tp"`: actual is `positive`, predicted is `positive`
- `"fp"`: actual is **not** `positive`, predicted is `positive`
- `"fn"`: actual is `positive`, predicted is **not** `positive`
- `"tn"`: actual is not `positive`, predicted is not `positive`

All four keys are always in the dict, also when a count is 0. Do not use scikit-learn.
