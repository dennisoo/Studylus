Write `predict_rent(sizes, rents, size)`. `sizes` and `rents` are lists of numbers that belong together: the size of a flat in square metres and its monthly rent.

Train a `LinearRegression` on them and return the predicted rent for a flat of `size` square metres, rounded to a whole number as an `int`.

Remember the shape of the input: scikit-learn expects one row per flat, so `[50, 70]` has to become `[[50], [70]]`.
