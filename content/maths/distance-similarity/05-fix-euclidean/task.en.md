`euclidean(p, q)` should return the straight-line distance between two points: the length of the difference vector, $\sqrt{\sum_i (p_i - q_i)^2}$, from Pythagoras. For `[1, 1]` and `[4, 5]` that is `5.0`.

The function runs, but the answers are wrong. Click **Check**, compare the result for `[1, 1]` and `[4, 5]` with `5.0`, and find the line that calculates the wrong thing.

If the points have a different number of coordinates, the function raises a `ValueError`. Do not use NumPy or SciPy.
