Write `fit_line(xs, ys)` without scikit-learn or NumPy. Return the slope and the intercept of the best line as a tuple `(slope, intercept)`, each rounded to 2 decimals.

With `mean_x` and `mean_y` as the averages, the line with the smallest squared errors is:

- **slope** = sum of `(x - mean_x) * (y - mean_y)` over all points, divided by the sum of `(x - mean_x) ** 2`
- **intercept** = `mean_y - slope * mean_x`

There are at least two points, and not all `xs` are equal. Round only at the end.
