Write `standardize(train, test)` without scikit-learn or NumPy. Both arguments are lists of numbers, and `train` has at least one number.

Learn the **mean** and the **standard deviation** from `train` only. The standard deviation is the square root of the average of the squared distances to the mean: divide by the number of values, not by one less. Then return the standardized values of both lists as a tuple `(train_scaled, test_scaled)`, where each value is `(value - mean) / standard deviation`, rounded to 2 decimals.

If the standard deviation of `train` is 0 (all values are equal), divide by 1 instead. This is also what `StandardScaler` does. Round only at the end, and do not change the lists you get.
