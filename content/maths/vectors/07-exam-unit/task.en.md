Write `unit(v)`. A **unit vector** has length 1 and points in the same direction as `v`. You get it by dividing every component by the length of `v`: $\frac{v}{\lVert v \rVert}$.

For `[3, 4]` the length is $\sqrt{3^2 + 4^2} = 5$, so the result is `[0.6, 0.8]`. `v` can have any length of at least 1. Round every component to 3 decimals.

The zero vector has no direction, so there is no unit vector for it. Raise a `ValueError` in that case. Do not change `v`.

Use plain lists, without NumPy.
