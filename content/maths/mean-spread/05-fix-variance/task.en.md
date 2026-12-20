`variance(values)` should return the **population variance** of a list of numbers: the mean of the squared distances from the mean, $\sigma^2 = \frac{1}{n}\sum (x_i - \bar{x})^2$, so the sum is divided by the number of values $n$. An empty list raises a `ValueError`.

The function gives wrong results, and it even crashes for some lists. Try it with a few lists, find out why, and fix it. Do not change the list, and do not use the `statistics` module or NumPy.
