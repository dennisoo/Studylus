Write `fit_slope(xs, ys, rate, steps)` without NumPy, scikit-learn or other libraries. The model is `y = w * x` with one weight `w`. `xs` and `ys` are lists of numbers with the same length (at least one value), `rate` is the learning rate and `steps` the number of steps (0 or more).

The error is the **mean** of the squared errors over all $n$ points, and its slope at `w` is the mean of $2 (w x_i - y_i) x_i$:

```math
E(w) = \frac{1}{n}\sum_i (w x_i - y_i)^2
\qquad
E'(w) = \frac{1}{n}\sum_i 2 (w x_i - y_i) x_i
```

Start at `w = 0.0` and repeat `steps` times: `w = w - rate * slope`, with the slope $E'(w)$ from above. Return the final `w`, rounded to 3 places. Do not change `xs` or `ys`.

For `xs = [1, 2, 3]`, `ys = [2, 4, 6]`, rate 0.05 and 1 step, the result is `0.933`.
