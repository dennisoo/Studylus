Write `standardize(values)` without the `statistics` module or NumPy. Return a new list with the **z-score** of each value: $z = \frac{x - \bar{x}}{\sigma}$, where $\bar{x}$ is the mean and $\sigma$ the population standard deviation, rounded to 2 decimals. Keep the order.

Use the population standard deviation: the square root of the mean of the squared distances from the mean, so divide by the count and not by one less. Round only at the end.

Raise a `ValueError` for an empty list, and for a list whose values are all equal, because the standard deviation is 0 then. Do not change the list you get.
