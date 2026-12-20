An error alone does not say whether a model is any good. Compare it with the simplest possible guess: always predict the **average** of the actual values.

Write `score(actual, predicted)` without `sklearn.metrics`. Return

`1 - model_error / average_error`

rounded to 2 decimals. `model_error` is the sum of the squared errors of `predicted`. `average_error` is the sum of the squared errors when every prediction is the average of `actual`.

This number is called **R²**. A perfect model gets 1.0, always guessing the average gets 0.0, and a model that is even worse gets a negative value. The values in `actual` are never all equal.
