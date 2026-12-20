Write `outliers(values, limit)` without the `statistics` module or NumPy. Return the values that are **more than** `limit` standard deviations away from the mean, above or below, in their original order. The list may contain a value several times, and each copy is returned.

Use the population standard deviation: divide the sum of the squared distances by the count. A value exactly `limit` standard deviations away is not an outlier.

If all values are equal, the standard deviation is 0 and nothing is unusual: return an empty list. An empty `values` raises a `ValueError`. Do not change the list you get.
