Write `slope_at(f, x, h)`. `f` is a function of one number, `x` the point, and `h` a small positive number. Return the slope of `f` at `x`, measured between the points `x - h` and `x + h` (the central difference $\frac{f(x + h) - f(x - h)}{2h}$), rounded to 3 places.

For `lambda x: x * x` at `x = 3` with `h = 0.001`, the result is `6.0`.
