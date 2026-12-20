Write `nearest_label(points, labels, new_point)`. `points` is a list of known points, each one a list `[x, y]`. `labels` is a list with the label of each point (same length, at least one point). `new_point` is a list `[x, y]`.

Return the label of the known point that is closest to `new_point`. This is k nearest neighbours with k = 1, without scikit-learn.

Compare the **squared** distance `(x1 - x2) ** 2 + (y1 - y2) ** 2`. The closest point is the same, and no square root is needed. In the tests, the closest point is always unique, so you do not have to decide between ties.
