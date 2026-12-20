Write `closest(point, others)`. `point` is a list of numbers, and `others` is a non-empty list of points with the same number of coordinates.

Return the **index** in `others` of the point that is closest to `point`, measured as the straight-line (Euclidean) distance. If several points are equally close, return the index of the first one.

You may use `math.dist`. If a point in `others` has a different number of coordinates than `point`, raise a `ValueError`. Do not change the lists.
